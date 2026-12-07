import { useState } from "react";
import Logo from "./Logo.js";
import Form from './Form.js';
import PackingList from "./PackingList.js";
import Stats from "./Stats.js";

export default function App() {
  const [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((items) => [...items, item])
  }

  function handleDeleteItems(id) {
    setItems((items) => items.filter(item => item.id !== id))
  }

  function handleCheckBox(id) {
    setItems((items) => {
      const newItems = [...items];
      return newItems.map(item => item.id === id ? { ...item, packed: !item.packed } : item);
    })
  }

  function handleReset() {
    if (!items.length) return
    const confirmed = window.confirm('Are you sure you want to delete everything 😱')

    if (confirmed) setItems([])
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList items={items} onReset={handleReset} onDeleteItems={handleDeleteItems} onCheckBox={handleCheckBox} />
      <Stats items={items} />
    </div>
  );
};