import React, {useRef,useState} from "react";

export default function Ref(){
    const [value,setValue] = useState("Sonu Hazra");
    const inputRef = useRef();


    const handelRef = () => {
        // console.log("called");
        inputRef.current.value = "Sandip Hazra";
        inputRef.current.focus();
        inputRef.current.placeholder = "Enter Your Name";
    }


    return(
    <div>
        <input type="text" ref={inputRef}/>
        <button onClick={handelRef}>Click Me</button>
    </div>
    );
}