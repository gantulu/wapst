# GitHub Pages Deployment

## Repository deployment contract
- Repository: gantulu/wapst
- Deployment branch: main
- Public deployment directory: public/
- Build system: static files; no framework build or bundler.
- Workflow: .github/workflows/pages.yml
- Artifact upload path: public/

The workflow validates the manifest, frontend JavaScript, repository tests, and public-directory boundary before uploading the Pages artifact. The deployment job uses actions/configure-pages, actions/upload-pages-artifact, and actions/deploy-pages with job-scoped permissions.

## Required GitHub Pages setting
The publishing source must be GitHub Actions for the workflow artifact to become the published site. The last user-confirmed setting was Deploy from a branch, branch main, folder /(root). This repository workflow cannot change the external Pages setting.

Until Settings → Pages → Build and deployment → Source is confirmed as GitHub Actions, the isolated public/ artifact is not proven to be the live site. The repository Pages workflow and GitHub's branch-based Pages build can both appear in Actions history; inspect the actual publishing source and published deployment before declaring isolation complete.

Settings URL: https://github.com/gantulu/wapst/settings/pages

## Verification record
- Final Foundation Correction code commit: 76cc8d531b4fa44aafc4d64bb8e186c068aefc0c.
- Custom Pages workflow run 46167876897: success.
- Validation job: manifest validation, frontend JavaScript syntax, repository tests (including bidirectional Zoom Guard and devicePixelRatio tests), and public-directory boundary all passed.
- Uploaded artifact github-pages (artifact ID 15271813794) was downloaded and inspected. Its archive contains only the public website tree: index.html, sw.js, manifest.webmanifest, assets/, and src/. No docs/, supabase/, tests/, .github/, README.md, or package.json were present.
- GitHub-generated branch Pages build run 46167876623 also completed successfully on the same commit. This is consistent with the last user-confirmed branch-based publishing setting and means the actual live publishing source still needs confirmation.
- Browser-rendered live-site verification was not completed because the published URL could not be inspected through the available browser retrieval channel.

## Post-change checks
1. Confirm Pages source is GitHub Actions in repository settings.
2. Confirm validation job passes.
3. Inspect the uploaded artifact; it must contain only the contents of public/.
4. Confirm the deployment job succeeds.
5. Open https://gantulu.github.io/wapst/ and verify HTML, CSS, JavaScript, manifest, and Service Worker paths.
6. Verify Service Worker scope is /wapst/ and offline navigation returns the app shell.
