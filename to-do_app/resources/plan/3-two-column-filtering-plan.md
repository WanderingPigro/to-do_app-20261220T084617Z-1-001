# To-Do App — Step 3: Split into Two Columns via Filtering

## Context
`src/App.jsx` loads the items from `public/data.json` into an `items` state array (`useState` + a single `useEffect` that fetches `/data.json` on mount). The items currently render in one temporary "All Items" card (`.all-items` containing `ul.item-list`) between the input row and the two columns. The "To-Do" and "Complete" columns exist but are empty. The input row is still non-functional.

## Goal for this step
Remove the temporary "All Items" card and render the items inside the two columns: items with `done: false` under "To-Do" and items with `done: true` under "Complete". Both lists are derived from the single `items` state during render.

## What "done" looks like
- The "All Items" card is gone from the page.
- The "To-Do" column lists exactly 4 items, in `data.json` order: "Load items from JSON", "Split items into two columns", "Add a button to mark items complete", "Add and delete items". These display with normal text.
- The "Complete" column lists exactly 2 items, in `data.json` order: "Set up the Vite project", "Build the static layout". These display with struck-through, muted-color text.
- Changing an item's `done` value in `public/data.json` and refreshing the browser moves that item to the other column.
- `App.jsx` contains exactly one `useState` and exactly one `useEffect`.
- The input row is still non-functional.
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Derive the two arrays in `src/App.jsx`
   - Inside `App`, after the existing `useState` and `useEffect` and before the `return`, add two plain constants:
     - `const todoItems = items.filter((item) => !item.done);`
     - `const completeItems = items.filter((item) => item.done);`
   - Do not store these in state. Do not compute them inside an effect. Do not wrap them in `useMemo`.
2. Remove the temporary card
   - Delete the `<section className="column all-items">` block, including its `<h2>All Items</h2>` and `<ul className="item-list">`.
3. Render the "To-Do" column list
   - Inside the first `<section className="column">`, below `<h2>To-Do</h2>`, add `<ul className="item-list">`.
   - Inside it, map over `todoItems`, rendering `<li key={item.id} className="item">` that displays `item.text`.
4. Render the "Complete" column list
   - Inside the second `<section className="column">`, below `<h2>Complete</h2>`, add `<ul className="item-list">`.
   - Inside it, map over `completeItems`, rendering `<li key={item.id} className="item done">` that displays `item.text`.
5. Clean up styles in `src/App.css`
   - Delete the `.all-items` rule.
   - Keep `.item-list`, `.item`, `.item:last-child`, and `.item.done` rules unchanged.
6. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including the edit-`data.json`-and-refresh check. Revert any test edit to `data.json` afterward.

## What NOT to build yet
- No checkbox, button, or click handler on items (no marking complete or incomplete).
- No delete buttons.
- No working input or "Add" behavior; the input stays uncontrolled with no handlers.
- No empty-state messages (such as "No items yet") and no item counts.
- No extracting an item component or any other new component files; everything stays in `App.jsx`.
- No additional `useState`, `useEffect`, `useMemo`, `useReducer`, or context.
- No sorting or reordering of items.
- No localStorage and no writing back to `data.json`.
