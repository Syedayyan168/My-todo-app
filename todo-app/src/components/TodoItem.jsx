import { useState } from "react";

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div
      className="todo-item"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#1f1f2e",
        padding: "8px 12px",
        marginBottom: "10px",
        borderRadius: "8px",
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          style={{ width: "18px", height: "18px" }}
        />
        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            style={{
              background: "#2a2a3f",
              color: "white",
              border: "1px solid #555",
              borderRadius: "5px",
              padding: "5px 8px",
            }}
          />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              fontSize: "16px",
            }}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              style={{
                background: "#36d8f4ff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
                color: "white",
              }}
            >
              💾
            </button>
            <button
              onClick={() => setIsEditing(false)}
              style={{
                background: "#36d8f4ff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
                color: "white",
              }}
            >
              ❌
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              style={{
                background: "#03b69eff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
                color: "white",
              }}
            >
              ✏️
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{
                background: "#36d8f4ff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
                color: "white",
              }}
            >
              ❌
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
