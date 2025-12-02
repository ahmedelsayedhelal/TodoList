import { Todostore } from "./Store/Todostore"
import Todoitem from "./Todoitem"
const Todolist = () => {
    const todolist = Todostore((state)=>state.list)
  return (
    <div>
        <ul className="todo-list">
            {todolist.map((item)=>(
            <Todoitem key={item.id} todo={item} />

            ))}
        </ul>

      
    </div>
  )
}

export default Todolist
