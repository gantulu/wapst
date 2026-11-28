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

Until Settings → Pages → Build and deployment → Source is changed to GitHub Actions, the repository's isolated public/ artifact is not guaranteed to be the live site. Do not treat deployment isolation as production-verified before checking the setting and published artifact.

Settings URL: https://github.com/gantulu/wapst/settings/pages

## Verification record
Previous verified workflow runs:
- Custom Pages workflow run 46165983844: success.
- GitHub Pages build/deployment run 46165984111: success.

Those runs predate the public/ deployment isolation change. A new successful run and a live-site check are required after this commit. A workflow success alone does not prove the browser-rendered site is correct.

## Post-change checks
1. Confirm Pages source is GitHub Actions in repository settings.
2. Confirm validation job passes.
3. Inspect the uploaded artifact; it must contain only the contents of public/.
4. Confirm the deployment job succeeds.
5. Open https://gantulu.github.io/wapst/ and verify HTML, CSS, JavaScript, manifest, and Service Worker paths.
6. Verify Service Worker scope is /wapst/ and offline navigation returns the app shell.
