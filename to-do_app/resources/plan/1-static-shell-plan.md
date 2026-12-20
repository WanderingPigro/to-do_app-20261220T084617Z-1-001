# To-Do App — Step 1: Project Scaffold + Static Shell

## Goal for this step
Replace the default Vite starter screen with a hardcoded, styled shell of the to-do app: a title, a non-functional input row, and two empty columns labeled "To-Do" and "Complete". No state, no logic, no data.

## What "done" looks like
- Running `npm run dev` shows a page with no Vite/React starter content (no logos, no counter button, no "Edit src/App.jsx" text).
- The page shows a centered title: "To-Do List".
- Below the title is a row containing a text input (placeholder "Add a new task…") and an "Add" button. Typing in the input works visually; clicking "Add" does nothing.
- Below the input row are two side-by-side columns, each in a white card with a border and rounded corners, headed "To-Do" and "Complete". Both are empty.
- Page background is a soft off-white/gray; card surfaces are white; text is dark gray; the button is the primary accent color.
- Hovering the "Add" button visibly changes its color. Focusing the input (click or Tab) shows a visible accent-colored outline or ring. Tabbing to the button shows a visible focus outline.
- On a viewport narrower than 640px, the two columns stack vertically.
- Editing the title text in `App.jsx` and saving updates the browser without a manual refresh.
- No errors or warnings in the browser console or the terminal.

## Steps to implement
1. Clean up the Vite template
   - In `src/App.jsx`, remove all starter JSX, the `useState` counter, and the imports of `reactLogo` and `viteLogo`.
   - Replace the contents of `src/App.css` with the styles defined below (delete all starter rules).
   - Replace the contents of `src/index.css` with the global styles defined below (delete all starter rules).
   - Delete `src/assets/react.svg` and `public/vite.svg` if they are no longer referenced.
   - Keep `src/main.jsx` unchanged.
2. Define global styles and color palette in `src/index.css`
   - Declare CSS custom properties on `:root`:
     - `--color-bg: #f4f6fb`
     - `--color-surface: #ffffff`
     - `--color-text: #1f2937`
     - `--color-muted: #6b7280`
     - `--color-border: #e5e7eb`
     - `--color-primary: #4f46e5`
     - `--color-primary-hover: #4338ca`
     - `--radius: 10px`
   - Apply `box-sizing: border-box` to all elements.
   - Set `body` to `margin: 0`, `background: var(--color-bg)`, `color: var(--color-text)`, and a system font stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`).
   - Remove any `display: flex` / `place-items: center` / fixed `min-width` rules on `body` left over from the Vite template.
3. Build the static layout in `src/App.jsx`
   - Single functional component `App`, default export, no hooks, no props.
   - Structure:
     - Outer `<main className="app">`
     - `<h1 className="app-title">To-Do List</h1>`
     - `<div className="add-row">` containing:
       - `<input type="text" placeholder="Add a new task…" aria-label="New task" />` with no `value` and no `onChange`
       - `<button type="button">Add</button>` with no `onClick`
     - `<div className="columns">` containing two `<section className="column">` elements:
       - First: `<h2>To-Do</h2>`
       - Second: `<h2>Complete</h2>`
   - Do not use a `<form>` element in this step.
   - Import `./App.css` at the top of the file.
4. Style the layout in `src/App.css`
   - `.app`: `max-width: 800px`, `margin: 0 auto`, `padding: 2rem 1rem`.
   - `.app-title`: centered, `margin: 0 0 1.5rem`.
   - `.add-row`: `display: flex`, `gap: 0.5rem`, `margin-bottom: 1.5rem`.
   - `.add-row input`: `flex: 1`, padding `0.65rem 0.85rem`, `1px solid var(--color-border)`, `border-radius: var(--radius)`, `font-size: 1rem`; on `:focus` set `outline: 2px solid var(--color-primary)` with `outline-offset: 1px`.
   - `.add-row button`: padding `0.65rem 1.25rem`, `background: var(--color-primary)`, white text, no border, `border-radius: var(--radius)`, `font-size: 1rem`, `cursor: pointer`; `:hover` uses `var(--color-primary-hover)`; `:focus-visible` shows `outline: 2px solid var(--color-primary)` with `outline-offset: 2px`.
   - `.columns`: `display: grid`, `grid-template-columns: 1fr 1fr`, `gap: 1rem`.
   - `.column`: `background: var(--color-surface)`, `1px solid var(--color-border)`, `border-radius: var(--radius)`, `padding: 1rem 1.25rem`, `min-height: 200px`.
   - `.column h2`: `margin: 0 0 1rem`, `font-size: 1.1rem`, `color: var(--color-muted)`.
   - `@media (max-width: 640px)`: `.columns` becomes a single column (`grid-template-columns: 1fr`).
5. Verify
   - Run `npm run dev`, confirm every item in "What done looks like", and confirm the hot-reload edit check.

## What NOT to build yet
- No `useState`, `useEffect`, or any other hooks.
- No `data.json` and no sample to-do items.
- No functional input, "Add" behavior, or `<form>` submit handling.
- No separate child components (everything stays in `App.jsx`).
- No checkboxes, complete/incomplete toggles, or delete buttons.
- No item counts or empty-state messages.
