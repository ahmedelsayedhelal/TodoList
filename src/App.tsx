import Todoinput from './Todoinput'
import Todolist from './Todolist'

const App = () => {
  return (
      <div className="app-container">
      <h2>Todo List</h2>
      <Todoinput />
      <Todolist />
    </div>
  )
}

export default App
