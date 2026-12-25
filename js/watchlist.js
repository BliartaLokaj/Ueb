
/* ==================================
   FRAMEFLOW - WATCHLIST
================================== */

const WATCHLIST_KEY = "frameflow_watchlist";

function getWatchlist() {
    return JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
}

function saveWatchlist(list) {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
}

function updateWatchlistButtons() {
    document.querySelectorAll(".watchlist-btn").forEach(button => {
        const title = button.dataset.watchlistTitle;
        const saved = getWatchlist().includes(title);

        button.textContent = saved ? "✓ Added" : "+ Watchlist";
        button.classList.toggle("added", saved);
    });
}

function toggleWatchlist(title) {
    let list = getWatchlist();

    if (list.includes(title)) {
        list = list.filter(item => item !== title);
    } else {
        list.push(title);
    }

    saveWatchlist(list);
    updateWatchlistButtons();
}

document.addEventListener("click", function(event) {
    const button = event.target.closest(".watchlist-btn");

    if (!button) return;

    toggleWatchlist(button.dataset.watchlistTitle);

    if (document.getElementById("watchlist-grid")) {
        renderWatchlist();
    }
});


function renderWatchlist() {
    const grid = document.getElementById("watchlist-grid");
    const empty = document.getElementById("watchlist-empty");
    const count = document.getElementById("watchlist-count");

    if (!grid || typeof movies === "undefined") return;

    const savedTitles = getWatchlist();

    const savedMovies = movies.filter(movie =>
        savedTitles.includes(movie.title)
    );

    grid.innerHTML = savedMovies.map(movie =>
        createMovieCard(movie)
    ).join("");

    if (empty) {
        empty.style.display =
            savedMovies.length === 0 ? "block" : "none";
    }

    if (count) {
        count.textContent =
            `${savedMovies.length} ${savedMovies.length === 1 ? "Movie" : "Movies"}`;
    }

    updateWatchlistButtons();
}


document.addEventListener("DOMContentLoaded", function() {
    updateWatchlistButtons();
    renderWatchlist();
});
