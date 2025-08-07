import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Counter from './component/Counter';
import Home from './page/home';
import Header from './component/Header';
import TodoList from './component/TodoList';
import UserList from './component/UserList';


function App() {
  return (
    
      <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/counter' element={<Counter />} />
        <Route path='/todolist' element={<TodoList />} />
        <Route path='/userlist' element={<UserList />} />
      </Routes>
      </BrowserRouter>
    
  );
}

export default App;
