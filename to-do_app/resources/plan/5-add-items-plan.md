# To-Do App — Step 5: Add New Items

## Context
`src/App.jsx` loads items from `public/data.json` into an `items` state array (`useState` + one `useEffect` fetching `/data.json` on mount). Two arrays, `todoItems` and `completeItems`, are derived from `items` during render and shown in the "To-Do" and "Complete" columns. Each item has a control that marks it complete or incomplete by updating `items` immutably, which moves it between columns. The input row (a text input and an "Add" button inside `div.add-row`) is still non-functional: the input is uncontrolled and the button has no handler.

## Goal for this step
Make the input row work: typing fills a controlled input, and submitting (clicking "Add" or pressing Enter) appends a new item with `done: false` to `items`, then clears the input.

## What "done" looks like
- Typing in the input shows the typed text.
- Clicking "Add" with text entered appends a new item to the bottom of the "To-Do" column, displaying the typed text with leading and trailing spaces removed, and the input becomes empty.
- Pressing Enter while the input is focused does the same as clicking "Add".
- Submitting with an empty input, or an input containing only spaces, adds nothing and leaves the page unchanged.
- A newly added item can be marked complete with the existing control and moves to the "Complete" column.
- Adding two items with identical text works, and both appear.
- Refreshing the browser resets the list to the items in `public/data.json`.
- Compared with before this step, `App.jsx` has exactly one additional `useState` (for the input text) and no additional `useEffect`.
- No errors or warnings in the browser console or the terminal, including no "uncontrolled to controlled" warning and no duplicate-key warning.

## Steps to implement
1. Add input state in `src/App.jsx`
   - Add `const [newText, setNewText] = useState("");` next to the existing `useState` for `items`.
2. Add the submit handler in `src/App.jsx`
   - Define `handleAddItem(event)` inside `App`, above the `return`.
   - In order, the function must:
     - Call `event.preventDefault()`.
     - Create `const trimmed = newText.trim();`.
     - If `trimmed === ""`, return without changing state.
     - Create `const newItem = { id: crypto.randomUUID(), text: trimmed, done: false };`.
     - Call `setItems([...items, newItem]);`.
     - Call `setNewText("");`.
   - Do not use `push` or any other method that mutates `items`.
   - Do not use `items.length` to generate ids.
3. Update the input row markup in `src/App.jsx`
   - Change `<div className="add-row">` to `<form className="add-row" onSubmit={handleAddItem}>` and update the closing tag.
   - On the input, add `value={newText}` and `onChange={(event) => setNewText(event.target.value)}`. Keep `type="text"`, the placeholder, and `aria-label="New task"`.
   - On the button, set `type="submit"`. Remove any `onClick`.
4. Check styles
   - Confirm the existing `.add-row` rules in `src/App.css` still apply to the `<form>` element. Only change CSS if the layout, spacing, hover state, or focus state visibly differs from before this step.
5. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including adding an item with Enter, adding with the button, submitting empty and whitespace-only input, and marking a new item complete.

## What NOT to build yet
- No delete buttons or delete logic.
- No empty-state messages and no item counts.
- No visible error or validation message for empty input; empty submissions are silently ignored.
- No editing of existing item text.
- No saving to localStorage and no writing back to `data.json`.
- No changes to the mark-complete behavior or to the derived `todoItems` and `completeItems` logic.
- No duplicate-text prevention, maximum length, sorting, or placing new items at the top.
- No new component files; everything stays in `App.jsx`.
- No `useRef`, `useReducer`, context, or any new `useEffect`.
