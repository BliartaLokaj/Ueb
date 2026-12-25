
/* ==================================
   FRAMEFLOW - EXPLORE PAGE
================================== */

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("movie-search");
    const genreFilter = document.getElementById("genre-filter");
    const sortFilter = document.getElementById("sort-filter");
    const genreButtons = document.getElementById("genre-buttons");
    const movieGrid = document.getElementById("movies-grid");
    const emptyState = document.getElementById("empty-state");
    const resetButton = document.getElementById("reset-filters");
    const movieCount = document.getElementById("movie-count");

    let selectedGenre = "all";

    // CHECK REQUIRED FILES
    if (typeof movies === "undefined") {
        console.error("Movies not found. Check movies.js.");
        return;
    }

    if (typeof createMovieCard !== "function") {
        console.error("Movie card function not found. Check cards.js.");
        return;
    }

    // GET UNIQUE GENRES
    const genres = [
        ...new Set(movies.flatMap(movie => movie.genres || []))
    ].sort();

    // ADD GENRES TO DROPDOWN
    genres.forEach(genre => {

        const option = document.createElement("option");

        option.value = genre;
        option.textContent = genre;

        genreFilter.appendChild(option);
    });

    // ADD GENRE BUTTONS
    genres.forEach(genre => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "genre-btn";
        button.textContent = genre;
        button.dataset.genre = genre;

        genreButtons.appendChild(button);
    });

    // DISPLAY MOVIES
    function displayMovies(movieList) {

        movieGrid.innerHTML = movieList
            .map(movie => createMovieCard(movie))
            .join("");

        movieCount.textContent =
            `${movieList.length} ${movieList.length === 1 ? "Movie" : "Movies"}`;

        if (movieList.length === 0) {
            movieGrid.style.display = "none";
            emptyState.style.display = "block";
        } else {
            movieGrid.style.display = "grid";
            emptyState.style.display = "none";
        }

        // UPDATE FAVORITES IF FUNCTIONS EXIST
        if (typeof updateFavButtons === "function") {
            updateFavButtons();
        }

        if (typeof updateFavCount === "function") {
            updateFavCount();
        }
    }

    // SEARCH, FILTER AND SORT
    function filterMovies() {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        const dropdownGenre = genreFilter.value;
        const selectedSort = sortFilter.value;

        let filteredMovies = movies.filter(movie => {

            const title = (movie.title || "").toLowerCase();
            const director = (movie.director || "").toLowerCase();

            const matchesSearch =
                title.includes(searchValue) ||
                director.includes(searchValue);

            const matchesGenre =
                selectedGenre === "all" ||
                (movie.genres || []).includes(selectedGenre);

            const matchesDropdown =
                dropdownGenre === "all" ||
                (movie.genres || []).includes(dropdownGenre);

            return matchesSearch &&
                   matchesGenre &&
                   matchesDropdown;
        });

        // SORT BY RATING
        if (selectedSort === "rating") {

            filteredMovies.sort((a, b) =>
                Number(b.rating) - Number(a.rating)
            );
        }

        // SORT BY YEAR
        else if (selectedSort === "year") {

            filteredMovies.sort((a, b) =>
                Number(b.year) - Number(a.year)
            );
        }

        // SORT ALPHABETICALLY
        else if (selectedSort === "title") {

            filteredMovies.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        displayMovies(filteredMovies);
    }

    // SEARCH WHILE TYPING
    searchInput.addEventListener("input", filterMovies);

    // SEARCH WHEN PRESSING ENTER
    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            event.preventDefault();
            filterMovies();
        }
    });

    // GENRE DROPDOWN
    genreFilter.addEventListener("change", function() {

        selectedGenre = "all";

        genreButtons.querySelectorAll(".genre-btn")
            .forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.genre === "all"
                );
            });

        filterMovies();
    });

    // SORT DROPDOWN
    sortFilter.addEventListener("change", filterMovies);

    // GENRE BUTTONS
    genreButtons.addEventListener("click", function(event) {

        const button = event.target.closest(".genre-btn");

        if (!button) return;

        selectedGenre = button.dataset.genre;

        genreButtons.querySelectorAll(".genre-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        genreFilter.value = "all";

        filterMovies();
    });

    // RESET ALL FILTERS
    function resetFilters() {

        searchInput.value = "";
        genreFilter.value = "all";
        sortFilter.value = "default";

        selectedGenre = "all";

        genreButtons.querySelectorAll(".genre-btn")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.genre === "all"
                );
            });

        displayMovies(movies);
    }

    resetButton.addEventListener("click", resetFilters);

    // INITIAL DISPLAY - SHOW ALL MOVIES
    displayMovies(movies);

});
