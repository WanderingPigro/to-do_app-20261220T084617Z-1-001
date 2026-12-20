# To-Do App — Step 4: Mark Items Complete/Incomplete

## Context
`src/App.jsx` loads items from `public/data.json` into an `items` state array (`useState` + one `useEffect` fetching `/data.json` on mount). During render it derives `todoItems` (`!item.done`) and `completeItems` (`item.done`) with `.filter()` and renders each in a `ul.item-list` inside its column. Each `<li>` uses class `"item"` (To-Do) or `"item done"` (Complete) and displays only `item.text`. Items have no interactivity. The input row is still non-functional.

## Goal for this step
Add a checkbox to every item. Toggling a checkbox flips that item's `done` value in the `items` state, which moves the item to the other column.

## What "done" looks like
- Every item in both columns shows a checkbox to the left of its text.
- Checkboxes in the "To-Do" column are unchecked. Checkboxes in the "Complete" column are checked.
- Clicking an unchecked checkbox in "To-Do" immediately moves that item to the "Complete" column, where it shows as checked with struck-through, muted text.
- Clicking a checked checkbox in "Complete" immediately moves that item back to "To-Do", unchecked with normal text.
- Clicking an item's text also toggles it.
- Within each column, items stay in the same relative order as in `public/data.json`.
- Toggling one item does not change any other item.
- Pressing Tab moves focus to a checkbox, shows a visible focus outline, and pressing Space toggles it.
- Hovering over an item's row changes the cursor to a pointer.
- Refreshing the browser resets all items to the values in `public/data.json`.
- `public/data.json` is not modified by the app.
- `App.jsx` still contains exactly one `useState` and exactly one `useEffect`.
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Add the toggle handler in `src/App.jsx`
   - Inside `App`, before the `return`, define `handleToggle(id)`.
   - It calls `setItems` with the updater form: `setItems((prevItems) => prevItems.map(...))`.
   - Inside `map`, for the item whose `id` matches, return a new object `{ ...item, done: !item.done }`. For all other items, return the item unchanged.
   - Do not mutate any item or array in place.
2. Update the "To-Do" list items in `src/App.jsx`
   - Replace the contents of each `<li key={item.id} className="item">` with:
     - `<label className="item-label">`
       - `<input type="checkbox" checked={item.done} onChange={() => handleToggle(item.id)} />`
       - `<span>{item.text}</span>`
     - `</label>`
3. Update the "Complete" list items in `src/App.jsx`
   - Apply the same label/checkbox/span structure inside each `<li key={item.id} className="item done">`.
4. Style the items in `src/App.css`
   - `.item-label`: `display: flex`, `align-items: center`, `gap: 0.65rem`, `cursor: pointer`.
   - `.item-label input[type="checkbox"]`: `width: 1.1rem`, `height: 1.1rem`, `margin: 0`, `accent-color: var(--color-primary)`, `cursor: pointer`.
   - `.item-label input[type="checkbox"]:focus-visible`: `outline: 2px solid var(--color-primary)`, `outline-offset: 2px`.
   - `.item-label:hover span`: `color: var(--color-primary)`.
   - `.item.done .item-label:hover span`: `color: var(--color-muted)`.
   - Keep the existing `.item`, `.item:last-child`, and `.item.done` rules unchanged.
5. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including toggling items in both directions, using the keyboard, and refreshing.

## What NOT to build yet
- No working input or "Add" behavior; the input stays uncontrolled with no handlers.
- No delete buttons or delete logic.
- No empty-state messages and no item counts.
- No extracting an item component or any other new component files; everything stays in `App.jsx`.
- No additional `useState` or `useEffect`, and no `useReducer`, `useMemo`, or context.
- No animations or transitions when items move between columns.
- No localStorage and no writing back to `data.json`.
