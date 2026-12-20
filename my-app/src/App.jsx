import { useState, useEffect } from "react";
import './App.css'

function App() {
  const [items, setItems] = useState([]);
  const [newText, setNewText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => setItems(data))
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  const handleToggle = (id) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  function handleAddItem(event) {
    event.preventDefault();
    const trimmed = newText.trim();
    if (trimmed === "") return;
    const newItem = { id: crypto.randomUUID(), text: trimmed, done: false };
    setItems([...items, newItem]);
    setNewText("");
  }

  function handleDeleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  const todoItems = items.filter((item) => !item.done);
  const completeItems = items.filter((item) => item.done);

  return (
    <main className="app">
      <h1 className="app-title">To-Do List</h1>

      <form className="add-row" onSubmit={handleAddItem}>
        <input
          type="text"
          placeholder="Add a new task…"
          aria-label="New task"
          value={newText}
          onChange={(event) => setNewText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="columns">
        <section className="column">
          <div className="column-header">
            <h2>To-Do</h2>
            {!isLoading && (
              <span className="column-count">
                {todoItems.length} {todoItems.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          {isLoading ? (
            <p className="column-message">Loading…</p>
          ) : todoItems.length === 0 ? (
            <p className="column-message">All caught up — add a task above.</p>
          ) : (
            <ul className="item-list">
              {todoItems.map((item) => (
                <li key={item.id} className="item">
                  <label className="item-label">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => handleToggle(item.id)}
                    />
                    <span>{item.text}</span>
                  </label>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label={`Delete ${item.text}`}
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="column">
          <div className="column-header">
            <h2>Complete</h2>
            {!isLoading && (
              <span className="column-count">
                {completeItems.length} {completeItems.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          {isLoading ? (
            <p className="column-message">Loading…</p>
          ) : completeItems.length === 0 ? (
            <p className="column-message">No completed items yet.</p>
          ) : (
            <ul className="item-list">
              {completeItems.map((item) => (
                <li key={item.id} className="item done">
                  <label className="item-label">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => handleToggle(item.id)}
                    />
                    <span>{item.text}</span>
                  </label>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label={`Delete ${item.text}`}
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
