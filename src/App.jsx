import Counter from "./Counter"
import Todolist from "./Todolist"
function App() {

  return (
    <div className="border border-2 border-info">
      <h1>master component</h1>
      <Counter></Counter>
      <Todolist></Todolist>
    </div>
  )
}

export default App
