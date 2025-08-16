import React,{useContext} from "react";
import { ExampleContext } from "./ParentContext";

export default function ChildContext(){
    const data = useContext(ExampleContext);
    console.log("DATA FROM CHILD COMPONENT THROUGH CONTEXT_____",data);
    return(
        <div>
            <h2>Child Component</h2>
            {data.map((item) => (
                <div>
                    {item}
                </div>
            ))}
        </div>
    )
}