import React, {useState,useEffect} from "react";

export default function ShoppingCart(){
    const myCostItem = ["Water","daily ess","lunch","dinner","party"];
    const myCostItemPrices = [70,400,400,50,300];

    const handelClick = (val) =>{
        console.log(val);
    }

    const vowelCount = (str) =>{
        const vowel = 'aeiou'
        return str.toLowerCase().split('').filter(char => vowel.includes(char)).length
    }

    console.log(vowelCount("sandip"));
    console.log("siphza".slice(0,3))
    


    return(
        <div style={{height: '30vh',flexDirection: 'row',display: 'flex',justifyContent: 'center',alignItems: 'center'}}>
            <div style={{height: '20vh',width: '100vw',alignItems: 'center',display: 'flex',justifyContent: 'space-evenly'}}>
            {myCostItem.map((items,index)=>(
            <button onClick={handelClick} style={{height: '10vh',width: '10vw'}}>{items}</button>
            ))}
            </div>
        </div>
    );
}