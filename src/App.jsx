import React, { useState } from "react";
import TodoList from "./components/TodoList/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: input, editing: false }]);
    setInput("");
  };

  const handleRemove = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText, editing: false } : todo
    ));
  };

  const handleToggleEdit = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, editing: !todo.editing } : todo
    ));
  };

  return (
    <div className="app-container">
      <h2>Todo List</h2>
      <div className="add-todo-section">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new todo"
          className="input"
        />
        <button className="add-btn" onClick={handleAdd}>Add</button>
      </div>
      <TodoList
        todos={todos}
        onRemove={handleRemove}
        onEdit={handleEdit}
        onToggleEdit={handleToggleEdit}
      />
    </div>
  );
}

export default App;