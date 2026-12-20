# To-Do App — Step 6: Delete Items

## Context
`src/App.jsx` loads items from `public/data.json` into an `items` state array (`useState` + one `useEffect` fetching `/data.json` on mount). `todoItems` and `completeItems` are derived from `items` during render and shown in the "To-Do" and "Complete" columns. Each item has a control that marks it complete or incomplete by updating `items` immutably. The input row is a controlled `<form>` (`newText` state, `handleAddItem` submit handler) that appends new items with `crypto.randomUUID()` ids. Items cannot be removed yet.

## Goal for this step
Add a delete button to every item in both columns that removes that item from the `items` state.

## What "done" looks like
- Every item in the "To-Do" column and every item in the "Complete" column shows a delete button at the right edge of its row.
- The delete button shows the "×" character and has an accessible name of "Delete" followed by the item's text (for example, `aria-label="Delete Load items from JSON"`).
- Clicking a delete button removes that item from the page immediately, with no confirmation dialog.
- Deleting works from both columns, and works on items added through the input row.
- When two items have identical text, deleting one removes only that one.
- Remaining items keep their order and their done/not-done status after a delete.
- Clicking delete does not toggle the item's complete status.
- Deleting every item in a column leaves that column's heading visible with no items beneath it.
- Hovering a delete button shows a light red background and red "×". Tabbing to a delete button shows a visible focus outline.
- Refreshing the browser restores the items from `public/data.json`.
- Compared with before this step, `App.jsx` has no additional `useState` and no additional `useEffect`.
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Add the delete handler in `src/App.jsx`
   - Define `handleDeleteItem(id)` inside `App`, above the `return`.
   - The function calls `setItems(items.filter((item) => item.id !== id));`.
   - Do not use `splice`, `pop`, or any other method that mutates `items`.
   - Do not use array indexes to identify the item.
2. Add the delete button to both columns in `src/App.jsx`
   - In the `todoItems.map(...)` `<li>` and in the `completeItems.map(...)` `<li>`, add after the existing item content:
     - `<button type="button" className="delete-btn" aria-label={`Delete ${item.text}`} onClick={() => handleDeleteItem(item.id)}>×</button>`
   - If the toggle click handler is attached to the `<li>` or any parent of the delete button, call `event.stopPropagation()` in the delete button's `onClick` before calling `handleDeleteItem`.
   - Do not change the existing toggle control, the add handler, or the `key` props.
3. Add danger colors in `src/index.css`
   - Add to the existing `:root` variables:
     - `--color-danger: #dc2626`
     - `--color-danger-bg: #fee2e2`
4. Style the row and button in `src/App.css`
   - `.item`: ensure `display: flex`, `align-items: center`, and `gap: 0.5rem`. Preserve existing padding, border, and `.done` styles.
   - `.delete-btn`: `margin-left: auto`, `background: transparent`, `border: none`, `color: var(--color-muted)`, `font-size: 1.25rem`, `line-height: 1`, `padding: 0.15rem 0.5rem`, `border-radius: var(--radius)`, `cursor: pointer`.
   - `.delete-btn:hover`: `color: var(--color-danger)`, `background: var(--color-danger-bg)`.
   - `.delete-btn:focus-visible`: `outline: 2px solid var(--color-danger)`, `outline-offset: 2px`.
   - Items in the "Complete" column keep their struck-through text; the "×" must not be struck through.
5. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including deleting from both columns, deleting a newly added item, deleting one of two items with identical text, and deleting all items in a column.

## What NOT to build yet
- No confirmation dialog, undo, or "are you sure" step.
- No "Clear completed" or "Delete all" buttons.
- No animations or transitions when items are removed.
- No empty-state messages (such as "No items yet") and no item counts; those belong to Step 7.
- No editing of item text.
- No saving to localStorage and no writing back to `data.json`.
- No keyboard shortcuts for deleting.
- No changes to the add behavior, the mark-complete behavior, or the derived `todoItems` and `completeItems` logic.
- No new component files; everything stays in `App.jsx`.
- No `useRef`, `useReducer`, context, or any new `useState` or `useEffect`.
