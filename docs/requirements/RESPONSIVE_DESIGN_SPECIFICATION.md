# Responsive Design Specification

## Desktop
- Standard WhatsApp Web two-pane pattern.
- Sidebar fixed at 360px; conversation uses remaining width.
- Header and composer remain fixed within conversation column.
- Message history is independently scrollable.

## Mobile
- Single-column navigation.
- Chat list occupies viewport until a conversation is selected.
- Selecting a conversation hides list and shows conversation; back returns to list.
- Message history scrolls independently; composer stays at bottom.
- Respect safe-area insets and virtual keyboard viewport.

## App shell
- html, body, and #app use 100% width/height.
- #app is flex-column by default; desktop switches to row.
- Child panels use min-height: 0 for nested scrolling.
- Content regions use flex: 1 and overflow-y: auto.
