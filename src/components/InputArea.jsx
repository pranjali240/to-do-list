import React, { useState } from "react";

function InputArea({ onAdd }) {
    const [inputText, seInputText] = useState("");

    const handleChange = (e) => {
         seInputText(e.target.value);
    };

    const handleAdd = () => {
        onAdd(inputText);
        seInputText("");
    };

    const handleKeyPress = (e) => {
        if(e.key === "Enter"){
            handleAdd();
        }
    };

    return(
        <div className="input-area">
        <input
        type="text"
        placeholder="Write your task"
        value={inputText}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        className="todo-input"
        />
        <button className="add-btn" onClick={handleAdd}>Add</button>
        </div>
    );
}

export default InputArea;