
import { combineReducers, createStore } from "redux";
import { counterReducer } from "./counterReducer";
import { todoReducer } from "./todoreducer";
var reducer = combineReducers({ cntR: counterReducer, todoR: todoReducer })
var store = createStore(reducer)
export default store