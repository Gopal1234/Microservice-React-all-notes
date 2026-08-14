import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FlightSearch() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
  
    navigate(`/flights/${source}/${destination}`);
  };

  return (
    <div>
      <h2>Search Flights</h2>
      <input 
        type="text" 
        placeholder="Enter Source" 
        value={source} 
        onChange={(e) => setSource(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Enter Destination" 
        value={destination} 
        onChange={(e) => setDestination(e.target.value)} 
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default FlightSearch;
