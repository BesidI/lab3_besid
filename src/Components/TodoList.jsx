import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  // --- Initialize States ---
  const [todos, setTodos] = useState([]); // list of all headings + items
  const [headingInput, setHeadingInput] = useState(""); // heading input
  const [listInputs, setListInputs] = useState({}); // per-heading list inputs

  // --- Add Heading ---
  const handleAddTodo = () => {
    if (headingInput.trim() !== "") {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput("");
    }
  };

  // --- Delete Heading ---
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  // --- Handle List Input Change ---
  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };

  // --- Add List Item ---
  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== "") {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: "" });
    }
  };

  return (
    <div className="todo-container">
      <h1 className="title">My Todo List</h1>

      {/* Input for heading */}
      <div className="input-container">
        <input
          type="text"
          className="heading-input"
          placeholder="Enter heading"
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button
          className="add-list-button"
          onClick={handleAddTodo}
        >
          Add Heading
        </button>
      </div>

      {/* Display all todo headings */}
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{todo.heading}</h3>
              <button
                className="delete-button-heading"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete Heading
              </button>
            </div>

            {/* Display list items */}
            <div className="todo_inside_list">
              <ul>
                {todo.lists.map((item, listIndex) => (
                  <li key={listIndex}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Add list item input */}
            <div className="list-item">
              <input
                type="text"
                className="list-input"
                placeholder="Enter list item"
                value={listInputs[index] || ""}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
