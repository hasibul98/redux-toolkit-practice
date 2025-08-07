import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';

// const USER_PER_PAGE = 5;
export const fetchusers = createAsyncThunk(
    'users/fetchusers',
    async(page = 1) =>{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users`); 
        return await response.json();
    }
)


const userSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
        loading: false,
        error: null,
        currentPage: 1,
        itemsPerPage: 3,
        searchQuery: ''
    },
    reducers: {
        setpage: (state, action) =>{
            state.currentPage = action.payload;
        },
        setSearchQuery: (state, action) =>{
            state.searchQuery = action.payload;
            state.currentPage = 1;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchusers.pending, (state) =>{
                state.loading = false;
                state.error = null; 
            })
            .addCase(fetchusers.fulfilled, (state, action) =>{
                state.loading = false;
                state.users = action.payload;
                
            })
            .addCase(fetchusers.rejected, (state, action) =>{
                state.loading = false;
                state.error = action.error.message;
            })
    }
})

export const {setpage, setSearchQuery} = userSlice.actions;
export default userSlice.reducer;









