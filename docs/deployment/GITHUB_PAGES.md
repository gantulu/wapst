# GitHub Pages Deployment

- Repository: gantulu/wapst
- Branch: main
- Source: GitHub Actions
- Static site root: repository root
- No framework build or bundler.

The workflow validates JSON, JavaScript syntax and tests, uploads repository root, and deploys the artifact. It grants contents:read, pages:write, id-token:write.

A successful Actions run is required to confirm deployment. The workflow file does not itself change Pages Settings. Verify Settings → Pages → Build and deployment → Source = GitHub Actions.
