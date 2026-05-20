import { useState } from "react";
import "./App.css";

// ===============================
// STEP 2.1: DATA ARRAY
// list data to populate UI
// ===============================
const initialItems = [
  { id: 1, name: "Learn React Hooks", category: "Education" },
  { id: 2, name: "Build a Portfolio", category: "Work" },
  { id: 3, name: "Read Clean Code Book", category: "Education" },
  { id: 4, name: "Exercise Daily", category: "Health" },
  { id: 5, name: "Cook Healthy Meals", category: "Health" },
];

function App() {
  // ===============================
  // STEP 2.2: STORE DATA IN STATE
  // correctly via state changes
  // ===============================
  const [items, setItems] = useState(initialItems);
  const [inputValue, setInputValue] = useState("");
  const [category, setCategory] = useState("General");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ===============================
  // STEP 4.1: ADD ITEM
  // ✅ Validates input before adding
  // ✅ Updates state correctly
  // ===============================
  const addItem = () => {
    // Step 5.2 — Validate input
    if (!inputValue.trim()) {
      setError("❌ Item name cannot be empty!");
      setMessage("");
      return;
    }

    if (inputValue.trim().length < 3) {
      setError("❌ Name must be at least 3 characters!");
      setMessage("");
      return;
    }

    const isDuplicate = items.some(
      (item) => item.name.toLowerCase() === inputValue.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError("❌ This item already exists!");
      setMessage("");
      return;
    }

    // Generate unique id
    const newId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;

    // Update state with new item
    setItems([...items, { id: newId, name: inputValue.trim(), category }]);

    setInputValue("");
    setCategory("General");
    setError("");
    setMessage(`✅ "${inputValue.trim()}" added!`);
  };

  // ===============================
  // STEP 4.2: REMOVE ITEM
  // ✅ Filters list by id
  // ✅ Updates state correctly
  // ===============================
  const removeItem = (id) => {
    const removed = items.find((item) => item.id === id);
    setItems(items.filter((item) => item.id !== id));
    setMessage(`🗑️ "${removed.name}" removed!`);
    setError("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addItem();
  };

  // ===============================
  // RENDER
  // ===============================
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>📋 Dynamic List Manager</h1>
        <p>
          Total Items: <strong>{items.length}</strong>
        </p>
      </header>

      {/* Add Item Form */}
      <div className="add-section">
        <h2>Add New Item</h2>
        <div className="input-group">
          {/* Text Input */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setError("");
            }}
            onKeyPress={handleKeyPress}
            placeholder="Enter item name..."
            className="input-field"
          />

          {/* Category Select */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select-field"
          >
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Education">Education</option>
            <option value="Health">Health</option>
            <option value="Personal">Personal</option>
          </select>

          {/* Add Button */}
          <button onClick={addItem} className="btn-add">
            Add Item
          </button>
        </div>

        {/* Error Message */}
        {error && <p className="error-msg">{error}</p>}

        {/* Success Message */}
        {message && <p className="success-msg">{message}</p>}
      </div>

      {/* List Section */}
      <div className="list-section">
        <h2>Item List</h2>

        {/* Step 5.1 — Empty State */}
        {items.length === 0 ? (
          <div className="empty-state">
            <p>📭 No items in the list yet.</p>
            <p>Add a new item above to get started!</p>
          </div>
        ) : (
          // ===============================
          // STEP 3.1: map() FOR RENDERING

          // map() to render list from array
          //
          // STEP 3.2: KEY PROP
  
          // key prop on each list item
          // ===============================
          <ul className="item-list">
            {items.map((item) => (
              <li key={item.id} className="item-card">
                <div className="item-info">
                  <span className="item-id">#{item.id}</span>
                  <div>
                    <p className="item-name">{item.name}</p>
                    <span
                      className={`badge badge-${item.category.toLowerCase()}`}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Summary Footer */}
      {items.length > 0 && (
        <div className="summary">
          <p>
            📊 <strong>{items.length}</strong> items | Categories:{" "}
            {[...new Set(items.map((i) => i.category))].join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
