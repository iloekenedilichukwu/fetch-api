async function fetchData(query) {
    const response = await fetch(
        `https://countries.dev/name/${query}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    return data;
}
export { fetchData };