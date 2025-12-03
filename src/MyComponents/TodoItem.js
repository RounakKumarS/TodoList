import React from 'react';

export const TodoItem = ({ todo, onDelete }) => {
  return (
    <div className="todo-card">
      <h4>{todo.title}</h4>
      <p>{todo.desc}</p>
      <button className="todo-button" onClick={() => onDelete(todo)}>
        Delete
      </button>
    </div>
  );
};