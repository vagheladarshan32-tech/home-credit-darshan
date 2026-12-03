# HOME CREDIT DARSHAN — integration audit (2026-12-03)

## Verified read-only findings

- GitHub `main` at inspection: `a9e2d7b82bd7079663343711231d9797e66e4074`.
- Source backup branch: `backup-pre-integration-2026-12-03`.
- Live Google Sheet: `1H3LAMRylLDBBCfm1vwqYG37SW4nBsAWFMj25Jj9yyW4`.
- Spreadsheet copy created: `1SXqfYeBzdEyleDmThaGxcNTndnS-LdBaM3YL11o0LRM`.
- The GitHub `index.html` currently only links to an Apps Script deployment; there is no Sheets API integration in that file.
- The Apps Script editor project `1D7GxH5MsQyZP0cJNnk6DnwKbn_gPdjXVOvWdh5674mxFBcZGXYSi_y1Z` could not be opened/read by available connected tools. **No Apps Script code was changed and no Script deployment was attempted.**

## Confirmed sheet tabs (live metadata)

`ENTRY DETA`, `CALL REMINDER`, `Calling List`, `UTR ENTRY`, `TL REPORT`, `MONTHLY REPORT`, `Bike LIST`, `DEALER LIST`.

The README tab inventory predates the current spreadsheet and should not be used to migrate or overwrite tabs. The `ENTRY DETA` tab contains formulas in columns X/Y and Loan Status data validation in column N. `CALL REMINDER` column J also uses dropdown validation. Preserve existing triggers and validations.

## Security requirements before enabling live customer data

1. Inspect and back up **all** current Apps Script source files, manifest, deployments, project properties, and existing triggers. Review authorization scopes before editing.
2. Ensure account access is enforced **server-side**, not just through a client-side Google sign-in display. Apps Script web app settings must be checked against the actual signed-in and permitted Google users. Do not treat `Session.getActiveUser().getEmail()` as sufficient until its documented behavior is verified for the chosen deployment identity and access settings.
3. Never expose Aadhaar, PAN, loan, or phone numbers through an anonymous `doGet`, `doPost`, or permissive cross-origin JSON endpoint; never put service account secrets or bearer credentials in the public GitHub Pages repository.
4. Prefer serving authenticated data views through a restricted Apps Script web app with `HtmlService` + `google.script.run`, or an audited Google OAuth backend, rather than cross-origin fetches directly from public GitHub Pages.
5. Keep original sheet writes and automation unchanged unless individually tested on a non-production copy. Verify Loan Number uniqueness and use precise row updates instead of overwriting entire sheets.
6. Mask personal identifiers in the UI and logs, and prevent caching authenticated customer data in service workers/local storage.
7. Test authorized/unauthorized access, customer search, EMI due reminders, entry edits, RC updates, dropdowns, formula preservation, trigger behavior, and mobile use on a test spreadsheet before production deployment.

## Status

**Integration not completed or deployed.** Next dependency: access to original Apps Script source and deployment settings through a supported browser/computer-use session or an exported `clasp` project. Never replace uninspected production Apps Script files.
