import React, { useEffect } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchusers, setpage, setSearchQuery } from '../features/users/userSlice';

const UserList = ()=>{
    const dispatch = useDispatch();
    const {currentPage, error, loading, users, itemsPerPage, searchQuery} = useSelector(state => state.users);
    // console.log(dispatch);
    const USERS_PER_PAGE = 5;
   
    useEffect(()=>{
        // dispatch()
        // console.log(setpage)
        dispatch(fetchusers())
        console.log(dispatch(fetchusers(currentPage)))
    
    }, [dispatch]);
    const filteredUsers = users.filter( user => user.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;

    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

    
    return(
        <div>
            <h2>User List</h2>   
            <input type="text" placeholder='search by name...' value={searchQuery} onChange={(e)=> dispatch(setSearchQuery(e.target.value))} />   
            {loading && <p>Loading...</p>} 
            {error && <p>{error}</p>} 

            <ul>
                {
                    paginatedUsers.map(user =>(
                        <li>{user.name} - {user.email}</li>
                    ))
                }
            </ul>   
            <div>
                <button disabled = {currentPage === 1} onClick={()=> dispatch(setpage(currentPage - 1))}>Prev</button>
                <span>page {currentPage} of {totalPages}</span>
                <button onClick={()=> dispatch(setpage(currentPage + 1))} disabled={currentPage === totalPages}>next</button>
            </div>     
        </div>
    )
}

export default UserList;