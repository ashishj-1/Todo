import React from "react";
import TodoItem from "../TodoItem/TodoItem";
import "./TodoList.css";

function TodoList({ todos, onRemove, onEdit, onToggleEdit }) {
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onRemove={onRemove}
          onEdit={onEdit}
          onToggleEdit={onToggleEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;