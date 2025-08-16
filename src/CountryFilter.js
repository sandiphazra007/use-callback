import React,{useState,useEffect} from "react";

function CountryFilter () {
    const [data,setData] = useState([]);
    useEffect(()=>{
        const countryDeatils = async() => {
            try{
            const response = await fetch("https://restcountries.com/v3.1/all");
            const finalResult = await response.json();
            setData(finalResult);
            console.log(finalResult);
        }
        catch{
            console.log("ERROR");
        }
        }
        countryDeatils();
    },[])
    return (
        <div style={{ maxWidth: '100%', height: '100%'}}>
          <h2>🌍 Country Filter</h2>
    
          {/* Region Dropdown */}
          {/* <label>
            Select Region:
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              style={{ margin: '10px', padding: '5px', fontSize: '16px' }}
            >
              <option value="All">All</option>
              <option value="Asia">Asia</option>
              <option value="Europe">Europe</option>
              <option value="Africa">Africa</option>
              <option value="Americas">Americas</option>
              <option value="Oceania">Oceania</option>
            </select>
          </label> */}
    
          {/* Search Input */}
          {/* <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for a country..."
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              margin: '10px 0',
            }}
          /> */}
    
          {/* Loading & Error Handling */}
          {/* {loading && <p>Loading countries...</p>}
          {error && <p style={{ color: 'red' }}>Error: {error}</p>} */}
    
          {/* Countries List */}
          {/* {filteredCountries.length === 0 && !loading && <p>No countries found.</p>} */}
          
          {/* <div style={{ listStyleType: 'none', padding: 0,width: '100%' }}>
            {data.map((country, index) => (
                <div style={{ backgroundColor: '#000', height: '30px', width: '50%', display: 'flex',justifyContent: 'center', flexDirection: 'row'}}>
              <div key={index} style={{ margin: '10px 0', fontSize: '18px' }}>
                <strong>{country.name.common}</strong>{' '}
                <img
                  src={country.flags.png}
                  alt={country.name.common}
                  style={{ width: '30px', height: '20px', marginLeft: '10px' }}
                />
              </div>
              </div>
            ))}
          </div> */}

          <div style={{backgroundColor: '#000', display: 'flex',justifyContent: 'center'}}>
            <div style={{backgroundColor:'#fff',height: '80%',width: '40%'}}>
                test
            </div>
          </div>
        </div>
      );
}
export default CountryFilter;