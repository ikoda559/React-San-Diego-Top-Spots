import './App.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TopSpots from './TopSpots'

function App() {
  const [topSpots, setTopSpots] = useState([]);
  
  useEffect(() => {
    axios
      .get('https://ccc.helloworldbox.com/items/top_spots')
      .then(response => response.data.data)
      .then(data => setTopSpots(data));
  }, []);

  return (
    <>
    <div className='container'>
      <h1>San Diego Top Spots</h1>
      <p>A list of the top 30 places to see in San Diego, California.</p>
      <TopSpots spots={topSpots}/>
    </div>
    </>
  );
};

export default App
