import React from 'react';

const TodoItem = ({ todo, onToggle }) => {
  return (
    <li className="todo-item">
      <span
        onClick={() => onToggle(todo.id)}
        className={todo.completed ? 'completed' : ''}
      >
        {todo.text}
      </span>
    </li>
  );
};

export default TodoItem;