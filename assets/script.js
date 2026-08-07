const uploadForm = document.querySelector("#upload-form");
const askForm = document.querySelector("#ask-form");
const troubleshootForm = document.querySelector("#troubleshoot-form");
const searchInput = document.querySelector("#search");
const documentsEl = document.querySelector("#documents");
const resultsEl = document.querySelector("#search-results");
const answerEl = document.querySelector("#answer");
const troubleshootResultEl = document.querySelector("#troubleshoot-result");
const toastEl = document.querySelector("#toast");
const refreshButton = document.querySelector("#refresh");
const totalDocumentsEl = document.querySelector("#total-documents");
const textReadyEl = document.querySelector("#text-ready");

let searchTimer = 0;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function renderList(items, className) {
  return `<ol class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }
  return data;
}

async function loadStats() {
  const stats = await requestJson("/api/stats");
  totalDocumentsEl.textContent = stats.total_documents;
  textReadyEl.textContent = stats.text_ready;
}

async function loadDocuments() {
  const docs = await requestJson("/api/documents");
  if (!docs.length) {
    documentsEl.className = "documents empty";
    documentsEl.textContent = "No documents uploaded yet.";
    return;
  }

  documentsEl.className = "documents";
  documentsEl.innerHTML = docs
    .map(
      (doc) => `
        <article class="document-card" data-id="${doc.id}">
          <div class="document-top">
            <div>
              <h3>${escapeHtml(doc.title)}</h3>
              <div class="meta">
                <span>${escapeHtml(doc.filename)}</span>
                <span>${escapeHtml(doc.category)}</span>
                <span>${new Date(doc.uploaded_at).toLocaleString()}</span>
                <span class="badge ${doc.has_text ? "" : "warning"}">${doc.has_text ? "searchable" : "stored only"}</span>
              </div>
            </div>
            <div class="actions">
              <button class="secondary summarize" type="button">Summarize</button>
              <button class="secondary edit" type="button">Edit</button>
              <button class="danger delete" type="button">Delete</button>
            </div>
          </div>
          <div class="answer empty summary-output">Summary not generated yet.</div>
          <form class="edit-form">
            <input name="title" value="${escapeHtml(doc.title)}" />
            <input name="category" value="${escapeHtml(doc.category)}" />
            <button type="submit">Save</button>
          </form>
        </article>
      `
    )
    .join("");
}

async function refreshAll() {
  await Promise.all([loadStats(), loadDocuments()]);
}

async function searchDocuments(query) {
  const q = query.trim();
  if (!q) {
    resultsEl.className = "results empty";
    resultsEl.textContent = "No query yet.";
    return;
  }

  const results = await requestJson(`/api/search?q=${encodeURIComponent(q)}`);
  if (!results.length) {
    resultsEl.className = "results empty";
    resultsEl.textContent = "No matching uploaded text found.";
    return;
  }

  resultsEl.className = "results";
  resultsEl.innerHTML = results
    .map(
      (result) => `
        <article class="result-card">
          <h3>${escapeHtml(result.title)}</h3>
          <div class="meta">
            <span>${escapeHtml(result.category)}</span>
            <span>score ${result.score}</span>
            <span>${result.has_text ? "searchable" : "stored only"}</span>
          </div>
          <p>${escapeHtml(result.excerpt)}</p>
        </article>
      `
    )
    .join("");
}

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(uploadForm);
  try {
    showToast("Uploading document...");
    const data = await requestJson("/api/upload", { method: "POST", body: formData });
    uploadForm.reset();
    await refreshAll();
    showToast(data.document.has_text ? "Uploaded and indexed." : "Uploaded. Text parser not available for this file type.");
  } catch (error) {
    showToast(error.message);
  }
});

askForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = new FormData(askForm).get("question");
  answerEl.className = "answer";
  answerEl.textContent = "Searching uploaded documents...";

  try {
    const data = await requestJson("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const citations = data.citations
      .map((item) => `<div class="citation">Citation: ${escapeHtml(item.document)} (${escapeHtml(item.filename)}), match score ${item.match_score}</div>`)
      .join("");
    answerEl.innerHTML = `<strong>Answer</strong>${escapeHtml(data.answer)}${citations}`;
  } catch (error) {
    answerEl.className = "answer empty";
    answerEl.textContent = error.message;
  }
});

troubleshootForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = new FormData(troubleshootForm).get("question");
  troubleshootResultEl.className = "answer";
  troubleshootResultEl.textContent = "Searching uploaded troubleshooting evidence...";

  try {
    const data = await requestJson("/api/troubleshoot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const citations = data.citations
      .map((item) => `<div class="citation">Citation: ${escapeHtml(item.document)} (${escapeHtml(item.filename)}), match score ${item.match_score}<br>${escapeHtml(item.excerpt)}</div>`)
      .join("");
    troubleshootResultEl.innerHTML = `<strong>${escapeHtml(data.answer)}</strong>${renderList(data.steps, "steps-list")}${citations}`;
  } catch (error) {
    troubleshootResultEl.className = "answer empty";
    troubleshootResultEl.textContent = error.message;
  }
});

searchInput.addEventListener("input", () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => searchDocuments(searchInput.value), 220);
});

documentsEl.addEventListener("click", async (event) => {
  const card = event.target.closest(".document-card");
  if (!card) return;

  if (event.target.classList.contains("edit")) {
    card.classList.toggle("is-editing");
  }

  if (event.target.classList.contains("summarize")) {
    const output = card.querySelector(".summary-output");
    output.className = "answer";
    output.textContent = "Summarizing from uploaded document text...";
    try {
      const data = await requestJson(`/api/documents/${card.dataset.id}/summary`);
      const summary = data.summary.length ? renderList(data.summary, "summary-list") : escapeHtml(data.message);
      output.innerHTML = `<strong>${escapeHtml(data.message)}</strong>${summary}<div class="citation">Citation: ${escapeHtml(data.citation.document)} (${escapeHtml(data.citation.filename)})</div>`;
    } catch (error) {
      output.className = "answer empty";
      output.textContent = error.message;
    }
  }

  if (event.target.classList.contains("delete")) {
    const title = card.querySelector("h3").textContent;
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await requestJson(`/api/documents/${card.dataset.id}`, { method: "DELETE" });
      await refreshAll();
      await searchDocuments(searchInput.value);
      showToast("Document deleted.");
    } catch (error) {
      showToast(error.message);
    }
  }
});

documentsEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const card = form.closest(".document-card");
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    await requestJson(`/api/documents/${card.dataset.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    await refreshAll();
    showToast("Document updated.");
  } catch (error) {
    showToast(error.message);
  }
});

refreshButton.addEventListener("click", refreshAll);

refreshAll().catch((error) => showToast(error.message));
