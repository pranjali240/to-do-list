import React, { useState } from "react";
import InputArea from "./components/InputArea";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
    const [todos, setTodos] = useState([]);

    const addTodo = (text) => {
        if (text.trim() === "") return;
        setTodos([...todos, { text, completed: false}]);
    };

    const toggleTodo = (index) => {
        const updatedTodos = todos.map((todo, i) =>
        i === index ? {...todo, completed: !todo.completed} : todo
    );
    setTodos(updatedTodos);
    };

    return(
        <div className="app-container">
            <h1 className="app-title">TO DO LIST</h1>
            <p className="date-display">{new Date().toDateString()}</p>
            <InputArea onAdd={addTodo} />
            <div className="todo-list">
                {todos.map((todo, index) => (
                    <TodoItem
                    key={index}
                    todo={todo}
                    onToggle={() => toggleTodo(index)}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;