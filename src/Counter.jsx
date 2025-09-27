import { connect } from "react-redux"
function Counter({count,inc,dec,reset}) {
  console.log("counter rendered")
  return (
    <div className='border border-2 border-success p-2 m-2'>

      <h1>counter:{count}</h1>
      <button onClick={() => { inc() }}>INCREMENT</button>
      <button onClick={() => { dec() }}>Decrement</button>
      <button onClick={() => { reset() }}>RESET</button>
    </div>
  )
}
function mapStateToProps(state){
  return state.cntR
}
function mapDispatchToProps(dispatch){
return {
  inc:()=>{
    dispatch({type:"INC"})
  },
  dec:()=>{
    dispatch({type:"DEC"})
  },
  reset:()=>{
    dispatch({type:"RESET"})
  }
}
}
export default connect(mapStateToProps,mapDispatchToProps)(Counter) 