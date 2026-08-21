# Google Sheets Setup Guide

To save your website's audit requests and contact enquiries directly to a Google Sheet, follow these steps to set up Google Apps Script:

## Step 1: Create a Google Sheet

1. Open Google Sheets and create a new spreadsheet.
2. Name the file: `AutoGroX Website Enquiries`
3. Name the active sheet/tab: `Website Enquiries`
4. Set up the header row (Row 1) with the following column headers in order:
   - Column A: `submitted_at_ist`
   - Column B: `lead_id`
   - Column C: `name`
   - Column D: `phone`
   - Column E: `email`
   - Column F: `company`
   - Column G: `improvement`
   - Column H: `source`
   - Column I: `status`
   - Column J: `notes`

## Step 2: Add the Apps Script Code

1. In your Google Sheet menu, click **Extensions** > **Apps Script**.
2. Delete any default code in the editor and paste the following script:

```javascript
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // 10 seconds timeout
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Website Enquiries");
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: "Sheet 'Website Enquiries' not found."
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = JSON.parse(e.postData.contents);
    
    // Generate a unique lead ID and timestamp in IST
    const leadId = "L-" + Utilities.formatDate(new Date(), "GMT+5:30", "yyyyMMdd-HHmmss") + "-" + Math.floor(Math.random() * 1000);
    const timestampIST = Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd HH:mm:ss");
    
    sheet.appendRow([
      timestampIST,
      leadId,
      data.fullName || "",
      data.phone || "",
      data.email || "",
      data.company || "",
      data.improvement || "",
      "Website",
      "New",
      "" // notes
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      leadId: leadId
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

## Step 3: Deploy as a Web App

1. At the top right of the Apps Script editor, click **Deploy** > **New deployment**.
2. Click the gear icon next to "Select type" and select **Web app**.
3. Set the configuration details:
   - **Description**: `AutoGroX Lead Integration v1`
   - **Execute as**: `Me (your-email@gmail.com)`
   - **Who has access**: `Anyone` (this is required so the website backend can post data to it)
4. Click **Deploy**.
5. Copy the **Web app URL** generated (it will look like `https://script.google.com/macros/s/.../exec`).

## Step 4: Configure the Website env

1. Open your `.env` file on the server.
2. Set the `GOOGLE_SHEETS_WEBHOOK_URL` variable to your copied URL:

   ```env
   GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
   ```

3. Restart the web server.
