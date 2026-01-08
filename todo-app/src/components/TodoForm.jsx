import { useState } from "react";

const TodoForm = ({ addTodo }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

return (
    <form onSubmit={handleSubmit} className="todo-form">
        <input
            type="text"
            placeholder="Add todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="todo-input"
        />
        <button className="todo-button">Add</button>
    </form>
);
};

export default TodoForm;
