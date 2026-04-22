import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Fetching countries...");

    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        console.log("Fetched:", response.data.length);
        setCountries(response.data);
      })
      .catch((err) => {
        console.error("Error:", err);
        setError("Failed to load country data");
      });
  }, []);

  const handleSearch = (event) => {
    const value = event.target.value;
    console.log("Typing:", value);

    setSearch(value);
    setSelectedCountry(null);
  };

  const handleShow = (country) => {
    console.log("Show clicked:", country.name.common);
    setSelectedCountry(country);
  };

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  console.log("Filtered count:", filtered.length);

  const countriesToShow = selectedCountry ? [selectedCountry] : filtered;

  return (
    <div style={{ fontFamily: "Arial", padding: "1rem" }}>
      <div>
        find countries <input value={search} onChange={handleSearch} />
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!selectedCountry && filtered.length > 10 && (
        <p>Too many matches, specify another filter</p>
      )}

      {!selectedCountry && filtered.length <= 10 && filtered.length > 1 && (
        <div>
          {filtered.map((country) => (
            <p key={country.cca3}>
              {country.name.common} <button onClick={() => handleShow(country)}>show</button>
            </p>
          ))}
        </div>
      )}

      {countriesToShow.length === 1 && (
        <div>
          <h2>{countriesToShow[0].name.common}</h2>

          <p>Capital: {countriesToShow[0].capital?.[0]}</p>
          <p>Area: {countriesToShow[0].area}</p>

          <h3>Languages</h3>
          <ul>
            {Object.values(countriesToShow[0].languages || {}).map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>

          <h3>Flag</h3>
          <img src={countriesToShow[0].flags.png} alt="flag" width="150" />

          {countriesToShow[0].coatOfArms?.png && (
            <>
              <h3>Coat of Arms</h3>
              <img
                src={countriesToShow[0].coatOfArms.png}
                alt="coat of arms"
                width="150"
              />
            </>
          )}
        </div>
      )}

      {!selectedCountry && filtered.length === 0 && <p>No matches</p>}
    </div>
  );
}

export default App;