import React, { useCallback, useState, useMemo } from 'react';
import './App.css';
import List from './List';
import Ref from './Ref';
import ParentContext from './ParentContext';
import ToDo from './ToDo';
import DropDown from './DropDown';
import API from './API';
import Parent from './Parent';
import CatFacts from './CatFacts';
import ShoppingCart from './ShoppingCart';
import CountryFilter from './CountryFilter';
// import LinearSearch from './LinearSearch';
import RecursiveBinarySearch from './RecursiveBinarySearch';

function App() {
  const [number, setNumber] = useState(1);
  const [dark,setdark] = useState(false);
  
  const getItems = useCallback((incrementer) => {
    return [number, number + 1 + incrementer, number + 2 + incrementer];
  },[number]);
  const theme = {
    backgroundColor: dark ? '#333' : '#fff',
    color: dark ? '#fff' : '#333',
    height: '100vh'
  }
  return (
    <div style={theme}>
      <div>WELCOME TO FACT CHANNEL</div>
      {/* <input type="number" value={number} style={{ width: '60%', height: '2%', borderColor: '#26cc91', marginTop: '1%' }} onChange={e =>  e !== NaN ? setNumber(parseInt(e.target.value)) : null}/>
      <button onClick={()=> setdark(prevDark => !prevDark)}>Toggle Theme</button>
      <List fromParent={getItems}/> */}
      {/* <div>
        <Ref />
      </div>
      <ParentContext />
      <ToDo />
      <DropDown />
      <API />
      <Parent /> */}
      {/* <CatFacts /> */}
      {/* <ShoppingCart /> */}
      {/* <ToDo /> */}
      {/* <CountryFilter /> */}
      {/* <LinearSearch /> */}
      <RecursiveBinarySearch />
    </div>
  );
}

export default App;
