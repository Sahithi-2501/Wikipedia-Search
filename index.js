let searchInputE1 = document.getElementById("searchInput");
let searchResultsE1 = document.getElementById("searchResults");
let spinnerE1 = document.getElementById("spinner");

function createAndAppendSearchResult(result) {
    let { link, title, description } = result;

    let resultItemE1 = document.createElement("div");
    resultItemE1.classList.add("result-item");

    let resultTitleE1 = document.createElement("a");
    resultTitleE1.classList.add("result-title");
    resultTitleE1.textContent = title;
    resultTitleE1.href = link;
    resultTitleE1.target = "_blank";

    resultItemE1.appendChild(resultTitleE1);

    let titleBreakE1 = document.createElement("br");
    resultItemE1.appendChild(titleBreakE1);

    let urlE1 = document.createElement("a");
    urlE1.classList.add("result-url");
    urlE1.href = link;
    urlE1.target = "_blank";
    urlE1.textContent = link;

    resultItemE1.appendChild(urlE1);

    let lineBreakE1 = document.createElement("br");
    resultItemE1.appendChild(lineBreakE1);

    let descriptionE1 = document.createElement("p");
    descriptionE1.classList.add("link-description");
    descriptionE1.innerHTML = description;
    resultItemE1.appendChild(descriptionE1);

    searchResultsE1.appendChild(resultItemE1);
}

function displayResults(searchResults) {
    searchResultsE1.innerHTML = ""; // Clear previous results
    for (let result of searchResults) {
        createAndAppendSearchResult(result);
    }
}

function searchWikipedia(event) {
    if (event.key === "Enter") {
        searchResultsE1.innerHTML = "";
        spinnerE1.classList.remove("d-none");

        let searchInput = searchInputE1.value;
        let url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchInput)}&format=json&origin=*`;

        fetch(url)
            .then(response => response.json())
            .then(jsonData => {
                spinnerE1.classList.add("d-none");
                let searchResults = jsonData.query.search.map(result => ({
                    title: result.title,
                    description: result.snippet,
                    link: `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`
                }));
                displayResults(searchResults);
            })
            .catch(error => {
                spinnerE1.classList.add("d-none");
                console.error("Error fetching Wikipedia data:", error);
            });
    }
}

searchInputE1.addEventListener("keydown", searchWikipedia);
