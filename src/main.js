import { fetchData } from "./fetch.js";
import { renderCountries } from "./ui.js";

const searchForm = document.querySelector("#search-form");

const searchInput = document.querySelector("#search-input");

const results = document.querySelector("#results");

searchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const query = searchInput.value.trim();
    if (!query) {
    results.innerHTML = "<p>Please enter a country name.</p>";
    return;
}

    try {
        results.innerHTML = `<div class="loader"></div>`;
        const data = await fetchData(query);
        await new Promise(function(resolve) {
            setTimeout(resolve, 800);
        });

        renderCountries(results, data);

    } catch (error) {
        results.innerHTML = "<p>Something went wrong. Please try again.</p>";
    }
});