
/* ==================================
   FRAMEFLOW - MOVIE CARDS
================================== */

function createMovieCard(movie) {

    const poster = movie.poster || "posters/inception.jpg";

    return `
        <article class="movie-card">

            <button
                type="button"
                class="fav-btn"
                data-id="${movie.id}"
                data-movie-id="${movie.id}"
                aria-label="Add ${movie.title} to favorites"
                aria-pressed="false">
                ♡
            </button>

            <div class="movie-poster">
                <img
                    src="${poster}"
                    alt="${movie.title} poster"
                    loading="lazy"
                    onerror="this.style.display='none';">

                <span class="movie-rating">
                    ★ ${movie.rating}
                </span>
            </div>

            <div class="movie-info">

                <h3 class="movie-title">
                    ${movie.title}
                </h3>

                <p class="movie-meta">
                    ${movie.year} · ${movie.director}
                </p>

                <p class="movie-genres">
                    ${movie.genres.join(" · ")}
                </p>

                <button
                    type="button"
                    class="watchlist-btn"
                    data-watchlist-title="${movie.title}">
                    + Watchlist
                </button>

            </div>

        </article>
    `;
}
