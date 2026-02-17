import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState(null);

  const addTodoItem = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      setTodoList((prev) =>
        prev.map((todo) =>
          todo.id === editId ? { ...todo, text: input } : todo,
        ),
      );
      setEditId(null);
    } else {
      const item = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      setTodoList((prev) => [...prev, item]);
    }

    setInput("");
  };

  const toggleCompleted = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  const clearCompleted = () => {
    setTodoList((prev) => prev.filter((todo) => !todo.completed));
  };

  return (
    <div className="page">
      <div className="todo-app">
        <h1>Todo List</h1>

        <div className="todo-input">
          <input
            type="text"
            placeholder="Enter todo"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addTodoItem}>{editId ? "Update" : "Add"}</button>
        </div>

        <ul className="todo-list">
          {todoList.map((res) => (
            <li key={res.id} className="todo-item fade-in">
              <input
                type="checkbox"
                checked={res.completed}
                onChange={() => toggleCompleted(res.id)}
              />

              <span className={res.completed ? "strike_through" : ""}>
                {res.text}
              </span>

              <div className="actions">
                <button onClick={() => editTodo(res)}>Edit</button>
                <button onClick={() => deleteTodo(res.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>

        <div className="footer">
          <p>
            Total: {todoList.length} | Completed:{" "}
            {todoList.filter((t) => t.completed).length}
          </p>

          <button className="clear-btn" onClick={clearCompleted}>
            Clear Completed
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;
