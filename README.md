# HOME CREDIT DARSHAN

A mobile-friendly customer EMI dashboard for the existing Customer EMI Manager Google Spreadsheet.

## Current status
- Responsive dashboard UI created.
- Customer entry form layout created.
- Records and reports screens prepared.
- **No customer data is fetched or stored by this static site yet.**
- Google Sheets connection is intentionally disabled until private authentication is configured.

## Existing spreadsheet
Spreadsheet ID: `1xyU7GpV5oB1-EK9an2VBzNfU5Pl7P-mTxVb3Evv6ANU`

Existing tabs include ENTRY DETA, RC UPDET, Calling List, UTR ENTRY, RC KIT, RC REPORT, MONTHLY REPORT and BIKE LIST.

## Important security note
Customer records contain sensitive Aadhaar/PAN and financial information. Do not publish a public Apps Script endpoint that returns spreadsheet rows. Do not put API keys, tokens, passwords, or spreadsheet credentials in this repository or browser JavaScript.

Before enabling live data:
1. Choose a proper Google sign-in/authentication design.
2. Restrict access to the authorized Google account(s).
3. Verify authorization on the server for every read/write request.
4. Keep Aadhaar/PAN masked in the dashboard unless explicitly needed.
5. Preserve the existing Customer EMI Manager Apps Script automation and triggers; add integration without replacing the current code.
6. Test using non-sensitive sample data before using real customer records.

## Publish as GitHub Pages
In the repository settings, open **Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The static dashboard will be published after GitHub Pages finishes its build.

The website is separate from the existing `darshan-mobile` project.
