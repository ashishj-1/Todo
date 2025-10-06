import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, onRemove, onEdit, onToggleEdit }) {
  const [editText, setEditText] = useState(todo.text);

  const handleEditSave = () => {
    if (editText.trim() !== "") {
      onEdit(todo.id, editText);
    }
  };

  return (
    <li className="todo-item">
      {todo.editing ? (
        <>
          <input
            value={editText}
            onChange={e => setEditText(e.target.value)}
            className="todo-edit-input"
          />
          <button className="todo-btn" onClick={handleEditSave}>Save</button>
          <button className="todo-btn" onClick={() => onToggleEdit(todo.id)}>Cancel</button>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <button className="todo-btn" onClick={() => onToggleEdit(todo.id)}>Edit</button>
          <button className="todo-btn" onClick={() => onRemove(todo.id)}>Remove</button>
        </>
      )}
    </li>
  );
}

export default TodoItem;