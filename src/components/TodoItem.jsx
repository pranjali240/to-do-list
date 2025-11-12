import React from "react";

function TodoItem({ todo, onToggle }) {
    return(
        <div
        className={`todo-item ${todo.completed ? "completed" : ""}`}
        onClick={onToggle}
        >
            <span className="checkbox"></span>
            <p className="todo-text">{todo.text}</p>
        </div>
    );
}

export default TodoItem;