# China Supplier Check

A static, browser-only self-check tool for overseas buyers reviewing a China supplier before payment. It uses plain HTML, CSS and JavaScript, with no build step, backend, database, external fonts or CDN dependencies.

## Preview locally

Open `index.html` directly in a modern browser. The form, report, scoring, copy and print controls all run on the page; submitted supplier details are not sent anywhere.

## Publish

The site is ready for static hosting. Put `index.html`, `styles.css`, `app.js` and this README in the published root of a repository or upload them to a static host.

- **GitHub Pages:** push the files to a repository, then select the branch and root folder under the repository's Pages settings.
- **Cloudflare Pages:** connect the repository and leave the build command blank; set the output directory to the folder containing `index.html` (the repository root if these files are at its top level).

## Scope and limitations

The free report is a self-check checklist. It does not query live Chinese enterprise-credit records, verify documents, contact suppliers, or guarantee a supplier or transaction. The optional deep-check service is described on the site; its scope and availability are handled through Fiverr. This is desk research only, not legal advice, an on-site inspection or payment handling.
