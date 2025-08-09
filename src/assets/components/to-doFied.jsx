import React, { useState } from "react";
import "./todo.css";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [newTask, setTask] = useState("");

  function add(e) {
    setTask(e.target.value);
  }
  function todoAdd() {
    if (newTask.trim() !== "") {
      setTodos((t) => [...t, newTask]);
      setTask("");
      console.log(todos);
    }
  }
  function toDelete(index) {
    const updatedtodo = todos.filter((e,i)=> i !==index);
    setTodos(updatedtodo);
  }

  return (
    <div className="todoForm">
      <h3>To-do LIST</h3>
      <div className="field">
        <input
          type="text"
          placeholder="Add Todo..."
          value={newTask}
          onChange={add}
        />
        <button onClick={todoAdd}>Add</button>
      </div>

      <div>
        {todos.map((item,index) => {
          return (
            <div className="taskCard">
              <span className="text">{item}</span>
              <span className="deleteButton" onClick={() => toDelete(index)}>
                Delete
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Todo;
