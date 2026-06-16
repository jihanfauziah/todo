import React, { useState, useEffect } from "react";
import styles from "./TodoForm.module.css";

function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Judul todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className={styles.input}
        type="text"
        placeholder="Deskripsi (opsional)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className={styles.actions}>
        {editingTodo && (
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>
            Batal
          </button>
        )}
        <button className={styles.submitBtn} type="submit">
          {editingTodo ? "✏️ Update" : "➕ Tambah"}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
