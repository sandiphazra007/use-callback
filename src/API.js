import React, { useState, useEffect } from "react";

export default function API() {
  const [data, setData] = useState([]);

  // Function to fetch data from API
  const fetchData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const finalData = await response.json();
      setData(finalData);
    } catch (error) {
      console.error('There was a problem with the fetch operation:', error);
    }
  };

  // Fetch data when the component mounts
  useEffect(() => {
    fetchData();
  }, []); // Empty dependency array ensures this runs only once

  return (
    <div>
      <h1>Fetched Todos</h1>
      <ul>
        {data.map(item => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
