import  { useState } from 'react'
import {Todostore} from './Store/Todostore'

const Todoinput = () => {
    const [task , setTask]= useState("")
    const addtask = Todostore((state)=> state.addtodo)
    const handleAdd = ()=>{
      if (!task)
      {
        alert("enter a vaild words")
      }
      else{
        addtask(task);
        setTask ("")
      }
    }
  return (
    <div className="todo-input">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  
  )
}

export default Todoinput
