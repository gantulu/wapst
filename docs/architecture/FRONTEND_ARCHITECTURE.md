# Frontend Architecture
- `index.html` is the static application entry.
- `src/app` owns bootstrap, PWA registration, and viewport interaction guards.
- `src/core` owns public configuration.
- `src/features` groups domain features.
- `src/services` owns backend adapters.
- `src/styles` owns semantic design tokens and layout.
- No build output or bundler is required.
- Relative asset paths support the GitHub Pages project subpath.
- Demo records are labelled preview data and are not server data.
