import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {increment, decrement, incrementByAmount} from '../features/counter/counterSlice'

function Counter(){
    const count =  useSelector((state)=> state.counter.value)
    console.log(useSelector(state => state.counter));
    const dispatch = useDispatch();
    return(
        <div>
                <h1>{count}</h1>
                <button onClick={()=> dispatch(increment()) }>+</button>
                <button onClick={()=>{
                    if(count > 0){
                        dispatch(decrement());
                    }
                } } > -</button>
                <button onClick={()=> dispatch(incrementByAmount(5))}>+5</button>
        </div>
    );
}

export default Counter;