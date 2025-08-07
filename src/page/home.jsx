import React from 'react';
import { Link } from 'react-router-dom';


function Home(){

    return(
        <div>
            <p><Link to='/counter'>counter</Link></p>
            <p><Link to= '/todolist'>Todo List</Link></p>
            <p><Link to= '/userlist'>user list</Link></p>
        </div>
    );
}

export default Home;