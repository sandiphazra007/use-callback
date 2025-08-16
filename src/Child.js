import React, {useEffect,useState} from "react";

export default function Child({dataFromParent}){
    const [data,setData] = useState(null);
    useEffect(()=>{
    console.log("CHILD COMPONENT CALLED",dataFromParent());
        const dataP = dataFromParent();
        setData(dataP);

    })
    return(
        <div>
            {data}
        </div>
    )
}