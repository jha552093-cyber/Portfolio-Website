// Add this at the top of your script
const IMG_PATH = "https://image.tmdb.org/t/p/w500";

// When rendering images:
img.src = IMG_PATH + movie.poster_path;

// Function to fetch data for a specific row
async function fetchData(title, fetchUrl, isLargeRow = false) {
    const response = await fetch(`https://api.themoviedb.org/3${fetchUrl}`);
    const data = await response.json();
    const movies = data.results;

    // Create the row container
    const mainContainer = document.querySelector(".main_content"); // Ensure you have a container in HTML
    const row = document.createElement("div");
    row.className = "row";
    
    const rowTitle = document.createElement("h2");
    rowTitle.innerText = title;
    row.appendChild(rowTitle);

    const postersContainer = document.createElement("div");
    postersContainer.className = "row_posters";
    row.appendChild(postersContainer);

    // Loop through movies and create images
    movies.forEach((movie) => {
        const image = document.createElement("img");
        image.className = isLargeRow ? "row_posterLarge" : "row_poster";
        
        // TMDB gives us a path; we must add the base_url to it
        image.src = `${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`;
        image.alt = movie.name || movie.title;
        
        postersContainer.appendChild(image);
    });

    document.body.appendChild(row);
}

// Example usage:
fetchData("NETFLIX ORIGINALS", requests.fetchNetflixOriginals, true);
fetchData("Trending Now", requests.fetchTrending);