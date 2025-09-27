import React from 'react'
import { connect } from 'react-redux'
import { addTodoActionCreator } from './store/actionCreator'
function Todolist({ todos,addTodo,deleteTodo}) {
  console.log("todolist rerendered")
  return (
    <div className='border boder-2 border-danger p-2 m-2'>

      <h1>todolist</h1>
      <input id="id1" />
      <button onClick={() => { addTodo(document.getElementById("id1").value) }}>
        AddTodo
       </button>
      <ul>
        {
          todos.map((todo, i) => {

            return <li key={i}>{todo}<button
             onClick={() => { deleteTodo() }} className='btn btn-secondary p-1 m-1'
             >Delete</button></li>
          })
        }
      </ul>
    </div>
  )
}
function mapStateToProps(state){
  return state.todoR
}
function mapDispatchToProps(dispatch){
  return {
    addTodo:(nt)=>{
      dispatch(addTodoActionCreator(nt))
    },
    deleteTodo:(dt)=>{
      dispatch({type:"DELETE_TODO",payload:dt})
    }
  }
}
export default connect(mapStateToProps,mapDispatchToProps)(Todolist)