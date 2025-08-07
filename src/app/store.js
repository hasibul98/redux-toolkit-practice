import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/counter/counterSlice';
import todoReducer from '../features/todos/todosSlice';
import userReducer from '../features/users/userSlice';
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        todos: todoReducer,
        users: userReducer
    }
})
