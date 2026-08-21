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

5. **(Recommended)** Select Row 1, click **View** > **Freeze** > **1 row** to keep headers visible when scrolling.
6. **(Recommended)** Select Row 1 and make the text **Bold** (Ctrl+B / Cmd+B) to distinguish it from the data.

## Step 2: Add the Apps Script Code

1. In your Google Sheet menu, click **Extensions** > **Apps Script**.
2. Delete any default code in the editor and paste the following script. *(Note: You can uncomment the MailApp code block if you want to receive an email notification for every new lead!)*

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
    
    // OPTIONAL: Send an email notification for the new lead
    // Uncomment the lines below and change "your-email@example.com" to your actual email address
    /*
    MailApp.sendEmail({
      to: "your-email@example.com",
      subject: "New Lead from AutoGroX Website",
      htmlBody: `<h3>New Lead Received</h3>
                 <p><strong>Name:</strong> ${data.fullName || "N/A"}</p>
                 <p><strong>Phone:</strong> ${data.phone || "N/A"}</p>
                 <p><strong>Email:</strong> ${data.email || "N/A"}</p>
                 <p><strong>Company:</strong> ${data.company || "N/A"}</p>
                 <p><strong>Lead ID:</strong> ${leadId}</p>`
    });
    */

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
