# Google Sheets Form Integration Setup Guide

This guide will walk you through setting up Google Sheets to receive form submissions from your website.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **"+ New"** to create a new spreadsheet
3. Name it something like **"Mirai Global - Contact Form Submissions"**
4. Click on **Sheet1** to ensure you're on the first sheet

## Step 2: Set Up Column Headers

In the first row of Sheet1, add these column headers (exactly as shown):
- **Column A:** `Date`
- **Column B:** `Full Name`
- **Column C:** `Company`
- **Column D:** `Email`
- **Column E:** `Phone`
- **Column F:** `Message`

**IMPORTANT:** The column headers MUST match the `name` attributes in your HTML form fields exactly. Don't forget to include "Date" in column A.

Your spreadsheet should look like:
```
Date | Full Name | Company | Email | Phone | Message
(data will be added here when forms are submitted)
```

## Step 3: Create Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. This will open a new browser tab with the Apps Script editor
3. Delete the default `myFunction` code
4. Copy and paste the following code:

```javascript
const sheetName = 'Sheet1'
const scriptProp = PropertiesService.getScriptProperties()

function intialSetup () {
 const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet()
 scriptProp.setProperty('key', activeSpreadsheet.getId())
}

function doPost (e) {
 const lock = LockService.getScriptLock()
 lock.tryLock(10000)

 try {
   const doc = SpreadsheetApp.openById(scriptProp.getProperty('key'))
   const sheet = doc.getSheetByName(sheetName)

   const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
   const nextRow = sheet.getLastRow() + 1

   const newRow = headers.map(function(header) {
     return header === 'Date' ? new Date() : e.parameter[header]
   })

   sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow])

   return ContentService
     .createTextOutput(JSON.stringify({ 'result': 'success', 'row': nextRow }))
     .setMimeType(ContentService.MimeType.JSON)
 }

 catch (e) {
   return ContentService
     .createTextOutput(JSON.stringify({ 'result': 'error', 'error': e }))
     .setMimeType(ContentService.MimeType.JSON)
 }

 finally {
   lock.releaseLock()
 }
}
```

## Step 4: Save and Run the Script

1. Click **Save** (or Ctrl + S)
2. A dialog will prompt you to name the project - call it **"Contact Form Handler"** (or any name you prefer)
3. Click the **Run** button (the play icon)
4. A permissions dialog will appear - click **Review permissions**
5. Select your Google account
6. You'll see a security warning - click **Advanced** at the bottom
7. Click **Go to Contact Form Handler (unsafe)** 
8. Click **Allow** to grant permissions
9. The script should complete successfully (you'll see "Execution completed" message)

## Step 5: Deploy as Web App

1. At the top right, click the **Deploy** button (or "New deployment")
2. Click the dropdown menu icon next to Deploy
3. Select **New deployment**
4. Click **Select type** dropdown and choose **Web app**
5. Fill in the form:
   - **New deployment:** (automatically filled)
   - **Description:** "Contact Form Handler" (this is optional, but helpful)
   - **Execute as:** Select your Google account (the one you're using)
   - **Who has access:** Select **"Anyone"**
6. Click **Deploy** button
7. A dialog will show your **Deployment ID** and a **URL** - **COPY THIS URL** (it will look like: `https://script.google.com/macros/s/AKfycbwXXXXXXXXX/exec`)

## Step 6: Update Your Website Code

1. Open [assets/js/main.js](assets/js/main.js) in your text editor
2. Find the line that says: `const scriptURL = 'https://script.google.com/macros/s/YOUR_GOOGLE_APPS_SCRIPT_URL/exec';`
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` with the actual deployment ID you copied from Step 5
   - For example, if your URL was `https://script.google.com/macros/s/AKfycbwAbCdEfGhIjKlMnOpQrStUvWxYz123456/exec`
   - You would only copy: `AKfycbwAbCdEfGhIjKlMnOpQrStUvWxYz123456`
   - And replace it in the line to: `const scriptURL = 'https://script.google.com/macros/s/AKfycbwAbCdEfGhIjKlMnOpQrStUvWxYz123456/exec';`

4. **Save** the file

## Step 7: Test Your Form

1. Go to your website: [index.html](index.html#contact)
2. Scroll to the **"Let's Discuss Your Requirements"** section
3. Fill out the contact form with test data
4. Click **"Submit Enquiry"** button
5. The button should show "Submitting..." and then "Thank You! We'll contact you soon."
6. Go back to your Google Sheet (refresh if needed)
7. You should see a new row with your test data and the submission date

## Troubleshooting

### Form data not appearing in Google Sheet?
- **Check column names:** Make sure the column headers in your Google Sheet match exactly: `Date`, `Full Name`, `Company`, `Email`, `Phone`, `Message`
- **Check script deployment:** Make sure you deployed the Apps Script as a Web App and set access to "Anyone"
- **Check URL:** Make sure you copied the correct deployment URL into main.js
- **Check form names:** Verify that the form input `name` attributes match the column headers

### Getting an error message?
- Open your browser's **Developer Console** (F12 or Ctrl+Shift+I)
- Look for the error message in the Console tab
- Common issues:
  - CORS error: This is usually fine despite the error message - the data may have still been sent
  - 404 error: Check that your script URL is correct in main.js

### Need to update the script later?
- Return to your Google Sheet → **Extensions** → **Apps Script**
- You can edit the existing script and redeploy using the same deployment (no new URL needed)
- Click **Deploy** → select your existing deployment → click **Redeploy**

## Important Notes

- **Column Header Matching:** The most common issue is that column headers must EXACTLY match the form input `name` attributes. Capital letters matter!
  - Form input: `name="Full Name"` → Column header: `Full Name` ✅
  - Form input: `name="full Name"` → Column header: `full Name` ✅
  
- **Date Format:** The Date column will automatically populate with the submission timestamp
  
- **Data Format:** All form data is stored as text in the spreadsheet
  
- **Email Notifications:** To get email notifications when new submissions arrive, you can:
  - Set up email notifications directly in Google Sheets (Tools → Notification rules)
  - Use [Zapier](https://zapier.com) to automatically email you (free up to 100/month)
  - Modify the Apps Script to send emails (requires additional code)

## Creating Additional Forms

If you want to create additional forms (like a sample request form), follow these steps:

1. **Create a new Google Sheet** with columns matching your form fields
2. **Create a new Apps Script** deployment following steps 3-5 above
3. **Create the HTML form** with matching `name` attributes
4. **Add JavaScript handler** in main.js similar to the existing form handler:

```javascript
(function() {
  const form = document.querySelector('#yourFormId');
  if (!form) return;

  const submitBtn = document.querySelector('#yourSubmitBtnId');
  const scriptURL = 'https://script.google.com/macros/s/YOUR_SECOND_SCRIPT_URL/exec';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // ... same logic as above ...
  });
})();
```

## Support

For more details, check out the original tutorial: https://dev.to/kromate/connecting-your-html-forms-to-a-google-spreadsheet-p9h

Happy form collecting!
