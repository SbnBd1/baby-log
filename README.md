# Baby Log

An English-language baby tracker for Safari and the iPhone Home Screen. No account, dependencies, analytics, or server database. Records and profile are saved in the current app/browser storage. No family information is embedded in this project.

Light and dark mode: Use the 🌙/☀️ button at the top-right to switch. The app follows your iPhone's system appearance on first load and remembers your manual choice on this device.

## Deploy

Serve the files in this folder unchanged from an HTTPS static site. If using GitHub Pages, publish from the repository’s `main` branch, root folder, and enable HTTPS. The asset paths are relative and support a repository subpath.

## Use on iPhone

Open the hosted HTTPS link in Safari. In the Share menu, choose **Add to Home Screen** (enable **Open as Web App** if shown), then **Add**. Open the new icon before logging or importing data, since Safari and the Home Screen app can use separate storage. The app can work offline once its initial assets have been cached. A separate App Store installation is not required.

To move records, open **Profile, backups & installation** → **Import backup** in the installed app. Import supports both this app’s JSON export and a compatible `{baby, entries}` JSON export from the existing log. Imports do not replace an existing record with the same ID. Keep backups private: JSON files are not encrypted by the app. The app does not automatically sync with Wabi, iCloud, or another device.

## Preview and maintain

Run `python3 -m http.server 8000` in this folder for local testing on the same computer. On a phone, use the deployed HTTPS link—not a ZIP preview or a local file. When revising cached assets, increment the cache name in `sw.js`. No diagnosis or treatment recommendations are provided.
