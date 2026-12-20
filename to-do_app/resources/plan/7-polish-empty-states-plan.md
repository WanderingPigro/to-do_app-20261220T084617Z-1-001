# To-Do App — Step 7: Polish and Empty States

## Context
The app is fully functional in `src/App.jsx`. Items load from `public/data.json` into an `items` state array (`useState` + one `useEffect` fetching `/data.json` on mount, with a `.catch` that logs errors). `todoItems` and `completeItems` are derived from `items` during render and shown in the "To-Do" and "Complete" columns. Items can be marked complete or incomplete, added through a controlled `<form>`, and deleted with a "×" button. Column headings are plain `<h2>` elements. An empty column shows only its heading, and there are no counts.

## Goal for this step
Add an item count to each column heading, show a message when a column has no items, and show a "Loading…" message in each column until the data file has loaded.

## What "done" looks like
- Each column heading row shows the column title on the left and a muted count on the right: "4 items", "1 item", or "0 items", matching the number of items in that column.
- Counts update immediately after adding, completing, uncompleting, or deleting an item.
- When the "To-Do" column has no items, it shows the message "All caught up — add a task above." instead of a list.
- When the "Complete" column has no items, it shows the message "No completed items yet." instead of a list.
- With browser dev tools network throttling set to "Slow 3G", refreshing the page shows "Loading…" in both columns and no count, and neither empty-state message appears before the data arrives.
- If `data.json` fails to load, the loading message disappears, both empty-state messages appear, and the error is logged to the console.
- Add, mark complete/incomplete, and delete still work exactly as before.
- Compared with before this step, `App.jsx` has exactly one additional `useState` (for loading) and no additional `useEffect`.
- `App.jsx` has no unused imports or variables, and there are no leftover starter-template files or `console.log` calls (the `console.error` in the fetch `.catch` stays).
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Add the loading state in `src/App.jsx`
   - Add `const [isLoading, setIsLoading] = useState(true);` next to the existing `useState` calls.
   - In the existing `useEffect` fetch chain, after the existing `.catch(...)`, add `.finally(() => setIsLoading(false));`.
2. Update the "To-Do" column markup in `src/App.jsx`
   - Replace the standalone `<h2>To-Do</h2>` with:
     - `<div className="column-header">` containing `<h2>To-Do</h2>` and, only when `isLoading` is false, `<span className="column-count">{todoItems.length} {todoItems.length === 1 ? "item" : "items"}</span>`.
   - Replace the column body with three mutually exclusive branches:
     - If `isLoading`: `<p className="column-message">Loading…</p>`.
     - Else if `todoItems.length === 0`: `<p className="column-message">All caught up — add a task above.</p>`.
     - Else: the existing `<ul className="item-list">` with its `todoItems.map(...)` unchanged.
3. Update the "Complete" column markup in `src/App.jsx`
   - Apply the same structure as the "To-Do" column using `completeItems`.
   - Empty message text: "No completed items yet."
4. Style the new elements in `src/App.css`
   - `.column-header`: `display: flex`, `justify-content: space-between`, `align-items: center`, `margin-bottom: 1rem`.
   - `.column h2`: set `margin: 0` (the spacing now comes from `.column-header`).
   - `.column-count`: `font-size: 0.85rem`, `color: var(--color-muted)`, `background: var(--color-bg)`, `padding: 0.15rem 0.6rem`, `border-radius: 999px`.
   - `.column-message`: `margin: 0`, `padding: 0.5rem 0`, `color: var(--color-muted)`, `font-size: 0.95rem`.
5. Clean up
   - Remove any unused imports, variables, CSS rules, and starter-template files left over from earlier steps.
   - Remove any `console.log` calls.
6. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including throttled loading, singular and zero counts, deleting all items in each column, and a full add, complete, and delete pass.

## What NOT to build yet
- No total or overall summary count above or between the columns.
- No progress bar or percentage.
- No search, filtering, sorting, or "Clear completed" button.
- No visible error message or retry button for a failed fetch beyond the empty-state messages.
- No localStorage and no writing back to `data.json`.
- No animations or transitions.
- No dark mode or other new theming.
- No extracting a `Column` or `Item` component or creating any new component files; everything stays in `App.jsx`.
- No `useRef`, `useReducer`, context, `useMemo`, or any new `useEffect`.
