import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./services/api";
import styles from "./App.module.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError("Gagal memuat data. Pastikan Laravel server berjalan.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingTodo) {
        const updated = await updateTodo(editingTodo.id, formData);
        setTodos(todos.map((t) => (t.id === editingTodo.id ? updated : t)));
        setEditingTodo(null);
      } else {
        const newTodo = await createTodo(formData);
        setTodos([newTodo, ...todos]);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = await updateTodo(todo.id, { is_done: !todo.is_done });
      setTodos(todos.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.is_done;
    if (filter === "done") return t.is_done;
    return true;
  });

  const doneCount = todos.filter((t) => t.is_done).length;

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>📋 Todo List</h1>
          <p className={styles.subtitle}>
            {doneCount}/{todos.length} selesai
          </p>
        </header>

        {error && (
          <div className={styles.error}>
            ⚠️ {error}
            <button onClick={() => setError("")} className={styles.closeErr}>✕</button>
          </div>
        )}

        <TodoForm
          onSubmit={handleSubmit}
          editingTodo={editingTodo}
          onCancel={() => setEditingTodo(null)}
        />

        <div className={styles.filters}>
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "Semua" : f === "active" ? "Aktif" : "Selesai"}
            </button>
          ))}
        </div>

        {loading ? (
          <p className={styles.loading}>⏳ Memuat data...</p>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onEdit={setEditingTodo}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default App;
