import React,{useState, useEffect} from "react";

function ToDo(){
    const [toDo,setToDo] = useState([]);
    const [newToDo, setNewToDo] = useState('');

    const handelSubmit = (e) => {
        e.preventDefault();
        setToDo([...toDo, newToDo]);
        setNewToDo('');
        console.log("val_",typeof(e));
    }
    
    useEffect(() => {
        console.log("ToDo List:", toDo);
    }, [toDo]);

    const handleRemove = (index) => {
        setToDo(toDo.filter((toDo,i)=> i !== index));
        console.log("check+",index)
    }
    return(
        <div>
            <form onSubmit={handelSubmit}>
                <input type="text" value={newToDo} onChange={(e)=> setNewToDo(e.target.value)}/>
                {newToDo !== null ? <button type="submit">Submit</button> : null}
                {/* <button type="submit">Submit</button> */}
            </form>
            <ul>
                {toDo.map((item,index)=>
                    <li key={index} >
                        {item}
                        <button onClick={()=> handleRemove(index)}>Remove</button>
                    </li>
                )}
            </ul>
        </div>
    );
}

export default ToDo;
