# Mobile Layout Specification

## Product scope
WAPST is a mobile-only application. The product interface is designed for mobile viewport sizes and uses a single-column navigation model.

Desktop two-pane layout, desktop sidebar sizing, and desktop-specific responsive transformations are outside the approved product scope. A desktop browser is not a target UX that must be supported. Do not add desktop layout requirements or infer a desktop breakpoint from this specification.

## Mobile navigation
- The chat list occupies the available application viewport until a conversation is selected.
- Selecting a conversation hides the chat list and displays the conversation view.
- A back action returns from the conversation view to the chat list.
- Navigation remains a single-column flow; do not display chat list and conversation side by side.

## Conversation view
- The message history is independently scrollable.
- The composer remains at the bottom of the conversation view.
- The header and composer remain available while the message history scrolls, subject to the mobile virtual keyboard and viewport behavior.
- Respect device safe-area insets.

## Application shell and scrolling
- html, body, and #app use 100% width and height.
- #app uses a flex-column layout.
- The primary content region uses flex: 1.
- Scrollable child regions use min-height: 0 where required to support nested flex scrolling.
- Content regions own their intended overflow behavior; avoid accidental page-level scrolling.

## Viewport behavior
- Account for mobile browser viewport changes, including the virtual keyboard.
- Use safe-area environment insets where needed.
- Do not assume a fixed physical screen size or device model.
- Do not introduce desktop-specific layout modes as a responsive enhancement; mobile-only is the approved product scope.
