const server = "http://localhost:3000/todos";

export const getTodo = async () => {
  const response = await fetch(server);
  const result = await response.json();
  return result;
};

export const addTodo = async (title: string) => {
  const response = await fetch(server, {
    method: "post",
    body: JSON.stringify({ id: crypto.randomUUID(), title, completed: false }),
  });
  const result = await response.json();
  return result;
};

export const deleteTodo = async (id: string) => {
  const response = await fetch(`${server}/${id}`, { method: "delete" });
  const result = await response.json();
  return result;
};
