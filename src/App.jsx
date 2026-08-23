import { useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setItems((prevItems) => [
      ...prevItems,
      { id: Date.now() + Math.random(), text: inputValue.trim() },
    ]);
    setInputValue('');
  };

  const handleRemoveItem = (id) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Add Items to List</h1>

        <form onSubmit={handleAddItem} className="input-form">
          <input
            type="text"
            name="item"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type something and press Enter"
            className="item-input"
          />
          <button type="submit" className="add-button">
            Add
          </button>
        </form>

        {items.length === 0 ? (
          <p className="empty-message">No items yet. Add your first one!</p>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item.id} className="item-row">
                <span className="item-text">{item.text}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(item.id)}
                  className="remove-button"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
