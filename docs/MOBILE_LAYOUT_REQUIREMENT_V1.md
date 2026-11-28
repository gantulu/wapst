# WAPST — Mobile Layout Requirement V1.0

**Status:** Approved and Locked  
**Target branch:** `main`  
**Scope:** Global application layout and content scrolling behavior

## 1. Global Height

The application must occupy the full available viewport height.

- `html`: `height: 100%`
- `body`: `height: 100%`
- `#root`: `height: 100%`

## 2. Root Layout

The root element must be a vertical Flexbox container.

| Property | Required value |
|---|---|
| `display` | `flex` |
| `flex-direction` | `column` |
| `height` | `100%` |
| `overflow` | `hidden` |

## 3. Content Layout

The main content area must fill the remaining space and own vertical scrolling.

| Property | Required value |
|---|---|
| `flex` | `1` |
| `min-height` | `0` |
| `overflow-y` | `auto` |
| `overflow-x` | `hidden` |

## 4. Scrolling Behavior

1. The application header must remain outside the scrolling content area.
2. The main content area must scroll vertically when its content exceeds the available height.
3. Bottom navigation, when present, must remain outside the scrolling content area.
4. Horizontal overflow must not be introduced by the application layout.
5. The document body must not become the primary scrolling container.
6. Header and bottom navigation must remain stable while the main content scrolls.

## 5. Reference CSS

```css
html,
body,
#root {
  width: 100%;
  height: 100%;
  margin: 0;
}

body {
  overflow: hidden;
}

#root {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.app-header,
.app-bottom-nav {
  flex: 0 0 auto;
}

.app-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}
```

The class names above are reference selectors. The implementation may use equivalent selectors while preserving the required layout behavior.

## 6. Acceptance Criteria

- [ ] `html`, `body`, and `#root` use full height.
- [ ] `#root` uses vertical Flexbox layout.
- [ ] Main content fills the remaining available height.
- [ ] Main content owns vertical scrolling.
- [ ] Header remains fixed relative to the application layout while content scrolls.
- [ ] Bottom navigation, when present, remains fixed relative to the application layout while content scrolls.
- [ ] No horizontal overflow is introduced by the application layout.
- [ ] The body is not the primary scrolling container.

## 7. Change Control

This requirement is approved and locked as **WAPST Mobile Layout Requirement V1.0**. Changes require an explicitly approved subsequent version.
