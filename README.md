# HOME CREDIT DARSHAN

A mobile-friendly customer EMI dashboard for the existing Customer EMI Manager Google Spreadsheet.

## Current status
- Responsive dashboard UI created.
- Customer entry form layout created.
- Records and reports screens prepared.
- Live Google Sheets integration is still pending deployment and end-to-end testing.
- The app must authenticate the authorized Google account on the server for every read/write request.

## Existing spreadsheet
Confirmed spreadsheet ID: `1H3LAMRylLDBBCfm1vwqYG37SW4nBsAWFMj25Jj9yyW4`

Existing tabs include ENTRY DETA, RC UPDET, Calling List, UTR ENTRY, RC KIT, RC REPORT, MONTHLY REPORT and BIKE LIST.

## Important security note
Customer records contain sensitive Aadhaar/PAN and financial information. Do not publish a public Apps Script endpoint that returns spreadsheet rows. Do not put API keys, tokens, passwords, or spreadsheet credentials in this repository or browser JavaScript.

Before enabling live data:
1. Use the confirmed spreadsheet ID above in the server-side Apps Script configuration.
2. Restrict access to the authorized Google account(s).
3. Verify Google sign-in tokens on the server for every read/write request.
4. Mask Aadhaar/PAN in the dashboard unless explicitly needed.
5. Preserve the existing Customer EMI Manager Apps Script automation and triggers; add integration without replacing current code.
6. Test using non-sensitive sample data before using real customer records.

## Publish as GitHub Pages
In the repository settings, open **Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The static dashboard will be published after GitHub Pages finishes its build.

The website is separate from the existing `darshan-mobile` project.
