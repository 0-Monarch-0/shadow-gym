# Shadow Gym — Android installable app

## Host on GitHub Pages
1. Upload the contents of this folder to the root of your GitHub repository (not the folder itself).
2. In the repo, Settings → Pages. Choose Deploy from a branch, `main`, folder `/root`, Save.
3. Wait for the Pages URL to appear, then open it in Chrome on Android.
4. Chrome menu (⋮) → Install app or Add to Home screen.

## Google Sheets backup
1. Create a Sheet called Shadow Gym Backup and open Extensions → Apps Script.
2. Paste `Code.gs`, save, select `setupShadowGym` and Run. Approve the prompts.
3. Execution log: copy `SHADOW_GYM_TOKEN:` value.
4. Deploy → New deployment → Web app; execute as Me, access Anyone. Deploy and copy URL.
5. App Status tab → Cloud Sync Setup: paste URL/token, save, then Backup/Push.

The app is a standalone PWA with offline asset caching. App data remains browser-local unless cloud sync is configured. Protect the sync token.
