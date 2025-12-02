import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Countries from "./Components/countries/countries";
import CountryCard from "./Components/countryCard/countryCard";
import SearchBar from "./Components/searchBar/searchBar";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get(
          "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
        );
        setCountries(res.data);
      } catch (error) {
        console.error("Failed to load", error);
      }
    }
    fetchData();
  }, []);

  const filterCountries = countries.filter((c) =>
    c.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <Countries countries={filterCountries} />
    </div>
  );
}

export default App;
