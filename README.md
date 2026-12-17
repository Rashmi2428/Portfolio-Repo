# Rashmi Guriya — Business Central Portfolio

A responsive static portfolio with an original editorial design, warm neutral palette, vertical navigation, and horizontal case-study layouts. The content and interactions are retained from the earlier deploy-ready build. Built with semantic HTML, CSS and vanilla JavaScript, with no framework, package installation, backend, external fonts or build step. All assets are local. The source and content can be maintained directly.

## Preview locally

Extract the ZIP. Open `index.html` in a browser, or serve the extracted folder with Python:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`. The clipboard button works on HTTPS or localhost when browser permission allows it. All main content and credential links remain available without JavaScript.

## Publish with GitHub Pages

1. Sign into your own GitHub account (or create one).
2. Create a **public** repository named `<your-github-username>.github.io` for a user homepage, or `portfolio` for a project site. Replace the placeholder with your real GitHub username.
3. Extract the ZIP and upload **the contents of the extracted folder**, not an additional enclosing folder. `index.html` must be at the repository root alongside `assets/` and `.nojekyll`.
4. Commit the files to the `main` branch. If uploading through the browser, make sure `.nojekyll` is also present; create an empty file with that name if it was omitted.
5. Open repository **Settings → Pages → Build and deployment → Source → Deploy from a branch**. Select `main` and `/(root)`, then Save.
6. After GitHub reports a successful deployment, open the URL shown in Settings → Pages. A user site normally uses `https://<your-github-username>.github.io/`; a project site uses `https://<your-github-username>.github.io/portfolio/`.
7. Verify the portfolio in desktop and mobile browsers, test the résumé download, LinkedIn profile and all four credentials. Then add the URL to LinkedIn's Featured section (Add a link) or the profile's website/contact information.

Official deployment documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit content and design

- `index.html` — all text, work history, projects, skills, credentials, contact details and SEO metadata. Projects use native `<details>` for expandable contributions. Set `data-category` to a matching filter when changing a project category.
- `assets/styles.css` — layout, light/dark theme variables, responsive breakpoints and visual treatments.
- `assets/app.js` — navigation, scroll progress, category filters, search, theme preference and email copy.
- `assets/profile.webp` — supplied portrait. Replace with a higher-resolution version if desired, keeping the filename or updating the image path and dimensions.
- `assets/Rashmi_Guriya_Resume.pdf` — latest supplied résumé with the approved summary. Replace this file to update the download.

## Before publishing

This is a public site. The supplied résumé PDF includes your phone number, email, LinkedIn address and named clients. The page itself shows the professional email and LinkedIn but does not separately display your phone number. Review the PDF and project descriptions for information that you are comfortable publishing; replace it with a public-safe version if needed. Confirm that you are authorized to publicly name clients and describe their work. No client source code, private project files, credentials or architecture secrets are included. The four Microsoft Learn URLs use the corrected mapping you approved. Verify each destination in your browser; the site does not independently authenticate credentials. PPA is labeled as ongoing development. The experience duration is as of December 2026 and should be updated as appropriate.

No GitHub username was supplied and no live repository was created. The site is ready to upload, not already deployed. This edition retains the portfolio content and interactions, while replacing the former dashboard visual treatment with a distinct, editorial layout and color system.
