import React, {useState} from "react";

export default function CatFacts(){
    const [fact, setFact] = useState('');
    const [newFacts, setNewFacts] = useState([]);
    const factsAPI = async() => {
        try{
            const data = await fetch("https://catfact.ninja/fact");
            const finalData = await data.json();
            setFact(finalData.fact);
            setNewFacts(prevFacts => [...prevFacts, finalData.fact]);
            console.log(newFacts);
           
        }
        catch{
            console.log("API getting error");
        }
    }
    const handelClick = async() => {
         await factsAPI();
    }

    (function tipChecker(bill,tipPercentage){
        return console.log(bill * (tipPercentage/100));
    })(785,7)
    return(
        <div style={{display: 'flex', flexDirection: 'column', padding: '10%'}}>
        <button style={{backgroundColor: '#26cc61', borderColor: 'blue', width: '10vw'}} onClick={handelClick}>Click Cat Facts</button>
        <ul style={{backgroundColor: '#e0e0e0'}}>
        {newFacts.map((item,index)=> 
            <li style={{padding: '10px',margin: '20px',borderRadius: '10px'}}>{item}</li>
        )}
        </ul>
        </div>
    )
}