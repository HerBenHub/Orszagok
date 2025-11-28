import { useState, useEffect } from "react";
import Orszagok from "./components/Countries";
import axios from "axios";
import "./index.css";


function App() {
  const [countries, setCountries] = useState([]);
  const backendUrl = "https://restcountries.com/v3.1/alpha/hu";

  useEffect(() => {  
    const orszagok = async () => {
      try {
        let results = await axios.get(backendUrl);
        setCountries(results.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    orszagok();
  }, []);

  return (
    <>
      <div className="app">
        <h1>Országok</h1>
        
        {countries.map((country, index) => (
        <Orszagok
          key={index}
          name={country.name}             
          capital={country.capital}
          currencies={country.currencies}
          borders={country.borders}
        />
      ))}

      </div>
    </>
  )
}

export default App
