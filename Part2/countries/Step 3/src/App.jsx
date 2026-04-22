import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);

  const api_key = import.meta.env.VITE_SOME_KEY;

  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => setCountries(response.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load country data");
      });
  }, []);

  useEffect(() => {
    if (!selectedCountry) return;

    const capital = selectedCountry.capital?.[0];
    if (!capital) return;

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${api_key}&units=metric`
      )
      .then((res) => setWeather(res.data))
      .catch((err) => {
        console.error("Weather error:", err);
        setWeather(null);
      });
  }, [selectedCountry, api_key]);

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);

    const filteredNow = countries.filter((c) =>
      c.name.common.toLowerCase().includes(value.toLowerCase())
    );

    // AUTO SELECT WHEN FULL NAME MATCHES OR ONLY ONE RESULT
    if (
      filteredNow.length === 1 ||
      filteredNow.some(
        (c) => c.name.common.toLowerCase() === value.toLowerCase()
      )
    ) {
      setSelectedCountry(filteredNow[0]);
    } else {
      setSelectedCountry(null);
      setWeather(null);
    }
  };

  const handleShow = (country) => {
    setSelectedCountry(country);
  };

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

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

          {weather && (
            <div>
              <h3>Weather in {countriesToShow[0].capital?.[0]}</h3>
              <p>Temperature: {weather.main.temp} °C</p>
              {weather.weather?.[0] && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt="weather icon"
                />
              )}
              <p>Wind: {weather.wind.speed} m/s</p>
              
            </div>
          )}
        </div>
      )}

      {!selectedCountry && filtered.length === 0 && <p>No matches</p>}
    </div>
  );
}

export default App;
