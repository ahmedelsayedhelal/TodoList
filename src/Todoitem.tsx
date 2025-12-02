import {Todostore} from "./Store/Todostore"
import type {Todooitem} from "./Store/Todostore"
import { useState } from "react";
const Todoitem = ({todo}:{todo:Todooitem}) => {
    const {removetodo,toggletodo,updatetodo} = Todostore();
    const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);
  const handleUpdate = () => {
    updatetodo(todo.id, newText);
    setIsEditing(false);
  };
  return (
    <div>
     <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggletodo(todo.id)}
      />
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.text}
        </span>
      )}
      {isEditing ? (
        <button onClick={handleUpdate}>Save</button>
      ) : (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      )}
      <button onClick={() => removetodo(todo.id)}>Remove</button>



















        </li>

      </div>

    )}
export default Todoitem
