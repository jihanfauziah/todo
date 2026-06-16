const BASE_URL = "http://localhost:8000/api";

export const getTodos = async () => {
  const res = await fetch(`${BASE_URL}/todos`);
  if (!res.ok) throw new Error("Gagal mengambil data");
  return res.json();
};

export const createTodo = async (data) => {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal menambah todo");
  return res.json();
};

export const updateTodo = async (id, data) => {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal mengupdate todo");
  return res.json();
};

export const deleteTodo = async (id) => {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Gagal menghapus todo");
  return res.json();
};
