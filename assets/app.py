from __future__ import annotations

import datetime as dt
import json
import os
import re
import sqlite3
import uuid
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse


ROOT = Path(__file__).resolve().parent
UPLOAD_DIR = ROOT / "uploads"
DB_PATH = ROOT / "factory_ai.db"
MAX_UPLOAD_BYTES = 25 * 1024 * 1024
TEXT_EXTENSIONS = {".txt", ".csv", ".tsv", ".md", ".json", ".html", ".htm", ".log"}
STOP_WORDS = {
    "about",
    "after",
    "again",
    "also",
    "and",
    "are",
    "because",
    "been",
    "between",
    "can",
    "for",
    "from",
    "have",
    "how",
    "into",
    "not",
    "should",
    "that",
    "the",
    "their",
    "then",
    "there",
    "this",
    "what",
    "when",
    "where",
    "which",
    "with",
    "your",
}


def init_storage() -> None:
    UPLOAD_DIR.mkdir(exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS documents (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                filename TEXT NOT NULL,
                stored_name TEXT NOT NULL,
                category TEXT NOT NULL,
                text_content TEXT NOT NULL,
                uploaded_at TEXT NOT NULL
            )
            """
        )


def db_rows(query: str, params: tuple = ()) -> list[sqlite3.Row]:
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        return conn.execute(query, params).fetchall()


def db_execute(query: str, params: tuple = ()) -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(query, params)


def normalize_words(text: str) -> set[str]:
    return {word for word in re.findall(r"[a-z0-9]{3,}", text.lower()) if word not in STOP_WORDS}


def score_document(query: str, row: sqlite3.Row) -> int:
    query_words = normalize_words(query)
    if not query_words:
        return 0
    haystack = normalize_words(f"{row['title']} {row['category']} {row['text_content']}")
    return len(query_words & haystack)


def excerpt_for(query: str, text: str) -> str:
    cleaned = re.sub(r"\s+", " ", text).strip()
    if not cleaned:
        return "No extractable text is available for this file type."
    words = normalize_words(query)
    lowered = cleaned.lower()
    first_hit = min((lowered.find(word) for word in words if lowered.find(word) >= 0), default=0)
    start = max(0, first_hit - 130)
    end = min(len(cleaned), first_hit + 360)
    prefix = "..." if start else ""
    suffix = "..." if end < len(cleaned) else ""
    return f"{prefix}{cleaned[start:end]}{suffix}"


def split_sentences(text: str) -> list[str]:
    cleaned = re.sub(r"\s+", " ", text).strip()
    return [sentence.strip() for sentence in re.split(r"(?<=[.!?])\s+", cleaned) if sentence.strip()]


def summarize_text(text: str, max_sentences: int = 5) -> list[str]:
    sentences = split_sentences(text)
    if not sentences:
        return []
    frequencies: dict[str, int] = {}
    for word in re.findall(r"[a-z0-9]{3,}", text.lower()):
        if word not in STOP_WORDS:
            frequencies[word] = frequencies.get(word, 0) + 1
    ranked = sorted(
        enumerate(sentences),
        key=lambda item: sum(frequencies.get(word, 0) for word in normalize_words(item[1])) / max(1, len(normalize_words(item[1]))),
        reverse=True,
    )
    selected_indexes = sorted(index for index, _ in ranked[:max_sentences])
    return [sentences[index] for index in selected_indexes]


def troubleshooting_steps(query: str, rows: list[tuple[int, sqlite3.Row]]) -> list[str]:
    query_words = normalize_words(query)
    steps: list[str] = []
    for _, row in rows:
        for sentence in split_sentences(row["text_content"]):
            sentence_words = normalize_words(sentence)
            if query_words & sentence_words:
                steps.append(sentence)
            if len(steps) >= 5:
                return steps
    return steps


def read_text_from_upload(path: Path) -> str:
    if path.suffix.lower() not in TEXT_EXTENSIONS:
        return ""
    raw = path.read_bytes()
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            return raw.decode(encoding, errors="strict")
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", errors="ignore")


def document_to_dict(row: sqlite3.Row, include_text: bool = False) -> dict:
    data = {
        "id": row["id"],
        "title": row["title"],
        "filename": row["filename"],
        "category": row["category"],
        "uploaded_at": row["uploaded_at"],
        "has_text": bool(row["text_content"].strip()),
    }
    if include_text:
        data["text_content"] = row["text_content"]
    return data


def parse_multipart(body: bytes, content_type: str) -> dict:
    boundary_match = re.search(r"boundary=(.+)", content_type)
    if not boundary_match:
        return {}
    boundary = boundary_match.group(1).strip().strip('"').encode()
    fields: dict[str, str | dict] = {}

    for part in body.split(b"--" + boundary):
        part = part.strip()
        if not part or part == b"--":
            continue
        if part.endswith(b"--"):
            part = part[:-2].strip()
        header_blob, _, payload = part.partition(b"\r\n\r\n")
        headers = header_blob.decode("utf-8", errors="ignore")
        disposition = re.search(r'name="([^"]+)"(?:;\s*filename="([^"]*)")?', headers)
        if not disposition:
            continue
        name, filename = disposition.group(1), disposition.group(2)
        payload = payload.rstrip(b"\r\n")
        if filename is None:
            fields[name] = payload.decode("utf-8", errors="ignore")
        else:
            fields[name] = {"filename": Path(filename).name, "content": payload}
    return fields


class FactoryAIHandler(BaseHTTPRequestHandler):
    server_version = "FactoryAI/1.0"

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path in {"/", "/index.html"}:
            return self.serve_file(ROOT / "index.html", "text/html; charset=utf-8")
        if parsed.path in {"/styles.css", "/script.js"}:
            mime = "text/css; charset=utf-8" if parsed.path.endswith(".css") else "application/javascript; charset=utf-8"
            return self.serve_file(ROOT / parsed.path.lstrip("/"), mime)
        if parsed.path == "/api/stats":
            return self.api_stats()
        if parsed.path == "/api/documents":
            return self.api_documents()
        if parsed.path == "/api/search":
            return self.api_search(parse_qs(parsed.query).get("q", [""])[0])
        match = re.fullmatch(r"/api/documents/([^/]+)/summary", parsed.path)
        if match:
            return self.api_document_summary(unquote(match.group(1)))
        self.respond_json({"error": "Not found"}, 404)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/upload":
            return self.api_upload()
        if parsed.path == "/api/ask":
            return self.api_ask()
        if parsed.path == "/api/troubleshoot":
            return self.api_troubleshoot()
        self.respond_json({"error": "Not found"}, 404)

    def do_PATCH(self) -> None:
        parsed = urlparse(self.path)
        match = re.fullmatch(r"/api/documents/([^/]+)", parsed.path)
        if match:
            return self.api_update_document(unquote(match.group(1)))
        self.respond_json({"error": "Not found"}, 404)

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        match = re.fullmatch(r"/api/documents/([^/]+)", parsed.path)
        if match:
            return self.api_delete_document(unquote(match.group(1)))
        self.respond_json({"error": "Not found"}, 404)

    def serve_file(self, path: Path, content_type: str) -> None:
        if not path.exists() or not path.is_file():
            return self.respond_json({"error": "File not found"}, 404)
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def respond_json(self, data: dict | list, status: int = 200) -> None:
        payload = json.dumps(data, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def api_stats(self) -> None:
        rows = db_rows("SELECT category, COUNT(*) AS count FROM documents GROUP BY category ORDER BY category")
        total = sum(row["count"] for row in rows)
        text_ready = db_rows("SELECT COUNT(*) AS count FROM documents WHERE length(trim(text_content)) > 0")[0]["count"]
        self.respond_json(
            {
                "total_documents": total,
                "text_ready": text_ready,
                "categories": [{"category": row["category"], "count": row["count"]} for row in rows],
            }
        )

    def api_documents(self) -> None:
        rows = db_rows("SELECT * FROM documents ORDER BY uploaded_at DESC")
        self.respond_json([document_to_dict(row) for row in rows])

    def api_search(self, query: str) -> None:
        rows = db_rows("SELECT * FROM documents")
        ranked = sorted(((score_document(query, row), row) for row in rows), reverse=True, key=lambda item: item[0])
        results = [
            {
                **document_to_dict(row),
                "score": score,
                "excerpt": excerpt_for(query, row["text_content"]),
            }
            for score, row in ranked
            if score > 0
        ]
        self.respond_json(results[:10])

    def api_upload(self) -> None:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > MAX_UPLOAD_BYTES:
            return self.respond_json({"error": "Upload is empty or too large."}, 400)
        fields = parse_multipart(self.rfile.read(length), self.headers.get("Content-Type", ""))
        upload = fields.get("document")
        if not isinstance(upload, dict) or not upload.get("filename"):
            return self.respond_json({"error": "Choose a document before uploading."}, 400)

        doc_id = uuid.uuid4().hex
        filename = str(upload["filename"])
        stored_name = f"{doc_id}_{filename}"
        stored_path = UPLOAD_DIR / stored_name
        stored_path.write_bytes(upload["content"])
        text_content = read_text_from_upload(stored_path)
        title = str(fields.get("title") or filename).strip() or filename
        category = str(fields.get("category") or "General").strip() or "General"
        uploaded_at = dt.datetime.now().replace(microsecond=0).isoformat()

        db_execute(
            """
            INSERT INTO documents (id, title, filename, stored_name, category, text_content, uploaded_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (doc_id, title, filename, stored_name, category, text_content, uploaded_at),
        )
        self.respond_json({"document": {"id": doc_id, "title": title, "filename": filename, "category": category, "has_text": bool(text_content)}})

    def api_ask(self) -> None:
        payload = self.read_json()
        question = str(payload.get("question", "")).strip()
        if not question:
            return self.respond_json({"error": "Question is required."}, 400)
        rows = db_rows("SELECT * FROM documents")
        ranked = sorted(((score_document(question, row), row) for row in rows), reverse=True, key=lambda item: item[0])
        matches = [(score, row) for score, row in ranked if score > 0 and row["text_content"].strip()]
        if not matches:
            return self.respond_json(
                {
                    "answer": "I do not know based on the uploaded documents. Upload a text-readable document that contains this information, then ask again.",
                    "citations": [],
                }
            )
        score, best = matches[0]
        excerpt = excerpt_for(question, best["text_content"])
        self.respond_json(
            {
                "answer": f"Based only on the uploaded document '{best['title']}', the most relevant text found is: {excerpt}",
                "citations": [{"document": best["title"], "filename": best["filename"], "match_score": score}],
            }
        )

    def api_document_summary(self, doc_id: str) -> None:
        rows = db_rows("SELECT * FROM documents WHERE id = ?", (doc_id,))
        if not rows:
            return self.respond_json({"error": "Document not found."}, 404)
        row = rows[0]
        if not row["text_content"].strip():
            return self.respond_json(
                {
                    "summary": [],
                    "message": "This document is stored, but no searchable text was extracted. Upload a text-readable file or add a parser for this file type.",
                    "citation": {"document": row["title"], "filename": row["filename"]},
                }
            )
        summary = summarize_text(row["text_content"])
        self.respond_json(
            {
                "summary": summary,
                "message": "Summary is extractive and uses only uploaded document text.",
                "citation": {"document": row["title"], "filename": row["filename"]},
            }
        )

    def api_troubleshoot(self) -> None:
        payload = self.read_json()
        question = str(payload.get("question", "")).strip()
        if not question:
            return self.respond_json({"error": "Troubleshooting question is required."}, 400)
        rows = db_rows("SELECT * FROM documents")
        ranked = sorted(((score_document(question, row), row) for row in rows), reverse=True, key=lambda item: item[0])
        matches = [(score, row) for score, row in ranked if score > 0 and row["text_content"].strip()]
        if not matches:
            return self.respond_json(
                {
                    "status": "not_found",
                    "answer": "No troubleshooting evidence was found in uploaded searchable documents.",
                    "steps": [],
                    "citations": [],
                }
            )
        steps = troubleshooting_steps(question, matches)
        citations = [
            {"document": row["title"], "filename": row["filename"], "match_score": score, "excerpt": excerpt_for(question, row["text_content"])}
            for score, row in matches[:3]
        ]
        self.respond_json(
            {
                "status": "matched",
                "answer": "Troubleshooting guidance below is extracted from uploaded documents only.",
                "steps": steps or [excerpt_for(question, matches[0][1]["text_content"])],
                "citations": citations,
            }
        )

    def api_update_document(self, doc_id: str) -> None:
        payload = self.read_json()
        title = str(payload.get("title", "")).strip()
        category = str(payload.get("category", "")).strip()
        if not title or not category:
            return self.respond_json({"error": "Title and category are required."}, 400)
        db_execute("UPDATE documents SET title = ?, category = ? WHERE id = ?", (title, category, doc_id))
        self.respond_json({"ok": True})

    def api_delete_document(self, doc_id: str) -> None:
        rows = db_rows("SELECT stored_name FROM documents WHERE id = ?", (doc_id,))
        if not rows:
            return self.respond_json({"error": "Document not found."}, 404)
        stored_path = UPLOAD_DIR / rows[0]["stored_name"]
        if stored_path.exists():
            stored_path.unlink()
        db_execute("DELETE FROM documents WHERE id = ?", (doc_id,))
        self.respond_json({"ok": True})


def main() -> None:
    init_storage()
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), FactoryAIHandler)
    print(f"Factory AI running at http://127.0.0.1:{port}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
