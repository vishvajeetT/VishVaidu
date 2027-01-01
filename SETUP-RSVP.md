# Connect the live wedding RSVP counter (free)

The invitation now includes a live confirmed-guest counter and an RSVP form. To make submissions shared across all visitors, connect it to a Google Sheet using Google Apps Script.

## 1. Create the private guest spreadsheet
1. Sign in to the Google account that should own the guest list.
2. Create a blank Google Sheet, for example **Vishvajeet & Vaidehi – Wedding RSVPs**.
3. Open **Extensions → Apps Script**.
4. Replace the starter code in `Code.gs` with the full contents of the `Code.gs` file supplied in this ZIP.
5. Save the project.

## 2. Deploy the endpoint
1. In Apps Script, choose **Deploy → New deployment**.
2. Select the gear icon and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** (the public invitation needs to submit without signing in).
5. Deploy and complete Google's authorization prompts.
6. Copy the Web app URL ending in `/exec`.

The sheet stays in your Google account; visitors do not get access to the sheet itself. The web app endpoint is public, so only collect information you are comfortable receiving through a public RSVP form. Avoid adding sensitive information.

## 3. Add the URL to the invitation
1. Open `index.html` in a text editor.
2. Find this line:
   `const RSVP_ENDPOINT = "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";`
3. Replace the placeholder with your copied `/exec` URL, keeping the quotation marks.
4. Save and upload the updated `index.html` and `Code.gs` is **not** uploaded to GitHub Pages; it stays in Apps Script. Upload the rest of the website files as usual.

## 4. Test
- Open the deployed invitation and submit a test RSVP.
- Confirm a new row appears in the private Google Sheet.
- The confirmed total should refresh within about a minute (and shortly after a submission).
- Delete the test row when finished.

## Notes
- The counter sums the guest counts for “Yes, happily attending” responses only.
- “Sorry, unable to attend” responses are saved with a guest count of zero.
- The form accepts up to 10 attendees per response. The `10+` choice is recorded as 10; adjust the form and script if you need a higher count.
- This setup uses Google Sheets and Apps Script without a paid hosting subscription, subject to Google's quotas and terms. Google may change its interface or deployment labels.
