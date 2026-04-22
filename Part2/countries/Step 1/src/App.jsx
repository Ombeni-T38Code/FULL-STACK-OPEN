import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Fetching countries...");

    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        console.log("Data fetched:", response.data.length);
        setCountries(response.data);
      })
      .catch((err) => {
        console.error("Error fetching countries:", err);
        setError("Failed to load country data");
      });
  }, []);

  const handleSearch = (event) => {
    console.log("User typing:", event.target.value);
    setSearch(event.target.value);
  };

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  console.log("Filtered:", filtered.length);

  return (
    <div>
      <div>
        find countries{" "}
        <input value={search} onChange={handleSearch} />
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {filtered.length > 10 && (
        <p>Too many matches, specify another filter</p>
      )}

      {filtered.length <= 10 && filtered.length > 1 && (
        <div>
          {filtered.map((country) => (
            <p  key={country.cca3}>{country.name.common}</p>
          ))}
        </div>
      )}

      {filtered.length === 1 && (
        <div>
          <h2>{filtered[0].name.common}</h2>

          <p>Capital: {filtered[0].capital?.[0]}</p>
          <p>Area: {filtered[0].area}</p>

          <h3>Languages</h3>
          <ul>
            {Object.values(filtered[0].languages || {}).map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>

          {/* FLAG */}
          <img
            src={filtered[0].flags.png}
            alt="flag"
            width="150"
          />

          {/* COAT OF ARMS */}
          {filtered[0].coatOfArms?.png && (
            <>
              <h3>Coat of Arms</h3>
              <img
                src={filtered[0].coatOfArms.png}
                alt="coat of arms"
                width="150"
              />
            </>
          )}
        </div>
      )}

      {filtered.length === 0 && <p>No matches</p>}
    </div>
  );
}

export default App;