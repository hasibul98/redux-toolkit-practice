import React, {useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import {addTodo, toggleTodo, deleteTodo} from '../features/todos/todosSlice';


const TodoList = () =>{
    const [input, setInput] = useState('');
    const dispatch = useDispatch();
    const todos = useSelector((state)=> state.todos);
    console.log(todos);

    const handleAdd = () =>{
        if(input.trim() !== ''){
            dispatch(addTodo(input))
            setInput(''); 
        }
    }

    return(
        <div className="todo-div">
            <h1 className="todo-h1">Todo List</h1>
            <br />
            <br />
           <div>
           <input type="text" value={input} placeholder="Add a task..."
            onChange={(e)=> setInput(e.target.value)} />
            <button onClick={handleAdd}>Add</button>
           </div>
            <div>
            <ul>
                {
                  todos.map((todo)=>(
                    <li className="todo-li">
                        <span className="todo-span" style= {{textDecoration: todo.completed ? "line-through" : 'none'}} onClick={()=> dispatch(toggleTodo(todo.id))}>
                            {todo.text}
                        </span>
                        <button className="todo-button" onClick={()=> dispatch(deleteTodo(todo.id))}>Delete</button>
                    </li>
                  ))  
                }
            </ul>
            </div>
        </div>
    );
}

export default TodoList;