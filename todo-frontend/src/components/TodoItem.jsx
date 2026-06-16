import React from "react";
import styles from "./TodoItem.module.css";

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className={`${styles.item} ${todo.is_done ? styles.done : ""}`}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.is_done}
        onChange={() => onToggle(todo)}
      />
      <div className={styles.text}>
        <p className={styles.title}>{todo.title}</p>
        {todo.description && (
          <p className={styles.desc}>{todo.description}</p>
        )}
      </div>
      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => onEdit(todo)}>✏️</button>
        <button className={styles.deleteBtn} onClick={() => onDelete(todo.id)}>🗑️</button>
      </div>
    </li>
  );
}

export default TodoItem;
