import React, { useEffect, useState } from "react";

export default function List({ fromParent }) {
    const [items, setItems] = useState([]);
    useEffect(() => {
        setItems(fromParent(5)); 
        console.log("Unnecessary calling!!!!!!!",fromParent(0));
    }, [fromParent])
    return items.map(item => <div key={item}>{item !== null ? item : null}</div>);
}

// only using usecallBack hooks we can return the whole function and we can use that return function.
// using useMemo hooks only return the value of the function means in our case only return value not the full function.
// THIS IS THE DIFFERENCE BETWEEN USEMEMO AND USECALLBACK HOOKS................