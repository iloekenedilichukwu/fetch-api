function renderCountries(results, countries) {
  results.innerHTML = "";

  countries.forEach(function (country) {
    const card = document.createElement("div");

    card.classList.add("country-card");

    card.innerHTML = `
            <h2>${country.name?.common || "Unknown"}</h2>
            <p>Capital: ${country.capital?.[0] || "N/A"}</p>
            <p>Population: ${country.population?.toLocaleString() || "N/A"}</p>
            <p>Region: ${country.region || "N/A"}</p>
        `;

    results.appendChild(card);
  });
}

export { renderCountries };
