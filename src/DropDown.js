import React, { useState } from "react";

function DropDown() {
    const obj = {
        sandip: ["CBNITS", "CG", "CTS"],
        anukram: ["CBNITS", "PWC", "Delloite"],
        kaustav: ["A", "B", "C"],
      };
    const [name,setName] = useState(null);
    const handelChange = (event) => {
        setName(event.target.value);
        console.log("event_",event.target.value);
    }
    return(
            <div>
                <select onChange={handelChange}>
                    <option>Select any name</option>
                    {Object.keys(obj).map((item)=> 
                    <option>
                        {item}
                    </option>)}
                </select>

                {name !== null && (
                <select>
                    {obj[name].map((name)=>
                    <option>{name}</option>
                    )}
                    </select>
                )}

            </div>
    );
}
export default DropDown;