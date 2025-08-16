import React, {useState,useEffect, useCallback} from 'react';
import Child from './Child';

export default function Parent(){
    const [counter,setCounter] = useState(0);
    const [test,setTest] = useState(1);
    const handelIncrease = () => {
        setCounter(counter + 1);
    }

    const handleDecrement = () => {
        setCounter(counter - 1);
    }

    const getData = useCallback(() => {
        return counter;
    },[counter]);

    return(
        <div>
            <button onClick={handelIncrease}>Increment</button>
            <Child dataFromParent={getData}/>
            <button onClick={handleDecrement}>Decrement</button>

            <button onClick={()=>setTest(test+1)}>Hooks</button>
        </div>
    )
}

