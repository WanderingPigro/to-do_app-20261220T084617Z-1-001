# To-Do App — Step 2: Static Data Rendering

## Context
The app has a static shell in `src/App.jsx`: a "To-Do List" title, a non-functional input row (text input + "Add" button), and two empty columns headed "To-Do" and "Complete". Styles live in `src/index.css` (CSS variables for the palette) and `src/App.css`. There is no state, no data, and no hooks yet.

## Goal for this step
Load a list of sample to-do items from a local JSON file into React state when the app mounts, and render all of them in one single list on the page.

## What "done" looks like
- A file `public/data.json` exists and contains 6 items, each shaped `{ "id": number, "text": string, "done": boolean }`, with at least 2 items where `done` is `true` and at least 2 where `done` is `false`.
- On page load, a white card headed "All Items" appears between the input row and the two columns.
- The card lists all 6 items as a vertical list, in the same order as in `data.json`, each showing its `text`.
- Items with `done: true` display with struck-through, muted-color text. Items with `done: false` display with normal text.
- Editing `public/data.json` (for example, changing an item's `text`) and refreshing the browser shows the change in the list.
- The "To-Do" and "Complete" columns are still empty.
- The input row is still non-functional.
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Create the data file
   - Create `public/data.json` containing an array of 6 objects with the fields `id`, `text`, `done`.
   - Use these items exactly:
     - `{ "id": 1, "text": "Set up the Vite project", "done": true }`
     - `{ "id": 2, "text": "Build the static layout", "done": true }`
     - `{ "id": 3, "text": "Load items from JSON", "done": false }`
     - `{ "id": 4, "text": "Split items into two columns", "done": false }`
     - `{ "id": 5, "text": "Add a button to mark items complete", "done": false }`
     - `{ "id": 6, "text": "Add and delete items", "done": false }`
2. Add state and the load effect in `src/App.jsx`
   - Add `import { useState, useEffect } from "react";` at the top.
   - Inside `App`, declare `const [items, setItems] = useState([]);`.
   - Add one `useEffect` with an empty dependency array `[]` that:
     - Calls `fetch("/data.json")`.
     - Parses the response with `.json()`.
     - Calls `setItems` with the parsed array.
     - Has a `.catch` that calls `console.error` with the error.
   - Do not add any other `useEffect`, `useState`, or derived variables.
3. Render the single list in `src/App.jsx`
   - Between the `.add-row` div and the `.columns` div, add:
     - `<section className="column all-items">` containing
     - `<h2>All Items</h2>`
     - `<ul className="item-list">`
   - Inside the `<ul>`, use `items.map(...)` to render one `<li>` per item.
   - Each `<li>` has `key={item.id}`, `className` set to `"item done"` when `item.done` is true and `"item"` otherwise, and displays `item.text`.
4. Style the list in `src/App.css`
   - `.all-items`: `margin-bottom: 1rem`, `min-height: 0`.
   - `.item-list`: `list-style: none`, `margin: 0`, `padding: 0`.
   - `.item`: `padding: 0.6rem 0`, `border-bottom: 1px solid var(--color-border)`.
   - `.item:last-child`: `border-bottom: none`.
   - `.item.done`: `text-decoration: line-through`, `color: var(--color-muted)`.
5. Verify
   - Run `npm run dev` and confirm every item in "What done looks like", including the edit-`data.json`-and-refresh check.

## What NOT to build yet
- No splitting or filtering of items into the "To-Do" and "Complete" columns; both columns stay empty.
- No second `useEffect`, no extra state for filtered lists, and no derived arrays.
- No checkbox, button, or click handler on items (no marking complete or incomplete).
- No delete buttons.
- No working input or "Add" behavior; the input stays uncontrolled with no handlers.
- No separate child component files; everything stays in `App.jsx`.
- No loading indicator, error message UI, or empty-state messages.
- No item counts.
- No localStorage and no writing back to `data.json`.