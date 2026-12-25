
// ==================================
// FRAMEFLOW - MOVIE DATABASE
// ==================================

const movies = [

    {
        id: 1,
        title: "Inception",
        director: "Christopher Nolan",
        year: 2010,
        rating: 8.8,
        genres: ["Sci-Fi", "Action", "Thriller"]
    },
    {
        id: 2,
        title: "Interstellar",
        director: "Christopher Nolan",
        year: 2014,
        rating: 8.7,
        genres: ["Sci-Fi", "Drama", "Adventure"]
    },
    {
        id: 3,
        title: "The Dark Knight",
        director: "Christopher Nolan",
        year: 2008,
        rating: 9.0,
        genres: ["Action", "Crime", "Drama"]
    },
    {
        id: 4,
        title: "Dune",
        director: "Denis Villeneuve",
        year: 2021,
        rating: 8.0,
        genres: ["Sci-Fi", "Adventure", "Drama"]
    },
    {
        id: 5,
        title: "Dune: Part Two",
        director: "Denis Villeneuve",
        year: 2024,
        rating: 8.5,
        genres: ["Sci-Fi", "Adventure", "Action"]
    },
    {
        id: 6,
        title: "Blade Runner 2049",
        director: "Denis Villeneuve",
        year: 2017,
        rating: 8.0,
        genres: ["Sci-Fi", "Drama", "Mystery"]
    },
    {
        id: 7,
        title: "Top Gun: Maverick",
        director: "Joseph Kosinski",
        year: 2022,
        rating: 8.2,
        genres: ["Action", "Drama"]
    },
    {
        id: 8,
        title: "The Martian",
        director: "Ridley Scott",
        year: 2015,
        rating: 8.0,
        genres: ["Sci-Fi", "Adventure", "Drama"]
    },
    {
        id: 9,
        title: "The Shawshank Redemption",
        director: "Frank Darabont",
        year: 1994,
        rating: 9.3,
        genres: ["Drama", "Crime"]
    },
    {
        id: 10,
        title: "Forrest Gump",
        director: "Robert Zemeckis",
        year: 1994,
        rating: 8.8,
        genres: ["Drama", "Romance"]
    },
    {
        id: 11,
        title: "Good Will Hunting",
        director: "Gus Van Sant",
        year: 1997,
        rating: 8.3,
        genres: ["Drama", "Romance"]
    },
    {
        id: 12,
        title: "Whiplash",
        director: "Damien Chazelle",
        year: 2014,
        rating: 8.5,
        genres: ["Drama", "Music"]
    },
    {
        id: 13,
        title: "The Prestige",
        director: "Christopher Nolan",
        year: 2006,
        rating: 8.5,
        genres: ["Drama", "Mystery", "Thriller"]
    },
    {
        id: 14,
        title: "Shutter Island",
        director: "Martin Scorsese",
        year: 2010,
        rating: 8.2,
        genres: ["Mystery", "Thriller", "Drama"]
    },
    {
        id: 15,
        title: "Knives Out",
        director: "Rian Johnson",
        year: 2019,
        rating: 7.9,
        genres: ["Mystery", "Crime", "Comedy"]
    },
    {
        id: 16,
        title: "The Truman Show",
        director: "Peter Weir",
        year: 1998,
        rating: 8.2,
        genres: ["Drama", "Comedy", "Sci-Fi"]
    },
    {
        id: 17,
        title: "The Social Network",
        director: "David Fincher",
        year: 2010,
        rating: 7.8,
        genres: ["Drama", "Biography"]
    },
    {
        id: 18,
        title: "12 Angry Men",
        director: "Sidney Lumet",
        year: 1957,
        rating: 9.0,
        genres: ["Drama", "Crime"]
    },
    {
        id: 19,
        title: "Spirited Away",
        director: "Hayao Miyazaki",
        year: 2001,
        rating: 8.6,
        genres: ["Animation", "Adventure", "Fantasy"]
    },
    {
        id: 20,
        title: "Coco",
        director: "Lee Unkrich",
        year: 2017,
        rating: 8.4,
        genres: ["Animation", "Adventure", "Family"]
    },
    {
        id: 21,
        title: "Ratatouille",
        director: "Brad Bird",
        year: 2007,
        rating: 8.1,
        genres: ["Animation", "Comedy", "Family"]
    },
    {
        id: 22,
        title: "The Lord of the Rings: The Fellowship of the Ring",
        director: "Peter Jackson",
        year: 2001,
        rating: 8.9,
        genres: ["Fantasy", "Adventure", "Action"]
    },
    {
        id: 23,
        title: "Harry Potter and the Sorcerer's Stone",
        director: "Chris Columbus",
        year: 2001,
        rating: 7.7,
        genres: ["Fantasy", "Adventure", "Family"]
    },
    {
        id: 24,
        title: "Paddington 2",
        director: "Paul King",
        year: 2017,
        rating: 7.8,
        genres: ["Comedy", "Family", "Adventure"]
    },
    {
        id: 25,
        title: "La La Land",
        director: "Damien Chazelle",
        year: 2016,
        rating: 8.0,
        genres: ["Romance", "Drama", "Music"]
    },
    {
        id: 26,
        title: "Pride and Prejudice",
        director: "Joe Wright",
        year: 2005,
        rating: 7.8,
        genres: ["Romance", "Drama"]
    },
    {
        id: 27,
        title: "A Quiet Place",
        director: "John Krasinski",
        year: 2018,
        rating: 7.5,
        genres: ["Horror", "Thriller", "Drama"]
    },
    {
        id: 28,
        title: "The Others",
        director: "Alejandro Amenábar",
        year: 2001,
        rating: 7.6,
        genres: ["Horror", "Mystery", "Thriller"]
    }

];

// ==================================
// MOVIE POSTER PATHS
// ==================================

const posterFiles = {
    "Inception": "posters/inception.jpg",
    "Interstellar": "posters/interstellar.jpg",
    "The Dark Knight": "posters/the-dark-knight.jpg",
    "Dune": "posters/dune.jpg",
    "Dune: Part Two": "posters/dune-part-two.jpg",
    "Blade Runner 2049": "posters/blade-runner-2049.jpg",
    "Top Gun: Maverick": "posters/top-gun-maverick.jpg",
    "The Martian": "posters/the-martian.jpg",
    "The Shawshank Redemption": "posters/the-shawshank-redemption.jpg",
    "Forrest Gump": "posters/forrest-gump.jpg",
    "Good Will Hunting": "posters/good-will-hunting.jpg",
    "Whiplash": "posters/whiplash.jpg",
    "The Prestige": "posters/the-prestige.jpg",
    "Shutter Island": "posters/shutter-island.jpg",
    "Knives Out": "posters/knives-out.jpg",
    "The Truman Show": "posters/the-truman-show.jpg",
    "The Social Network": "posters/the-social-network.jpg",
    "12 Angry Men": "posters/12-angry-men.jpg",
    "Spirited Away": "posters/spirited-away.jpg",
    "Coco": "posters/coco.jpg",
    "Ratatouille": "posters/ratatouille.jpg",
    "The Lord of the Rings: The Fellowship of the Ring": "posters/the-fellowship-of-the-ring.jpg",
    "Harry Potter and the Sorcerer's Stone": "posters/harry-potter.jpg",
    "Paddington 2": "posters/paddington-2.jpg",
    "La La Land": "posters/la-la-land.jpg",
    "Pride and Prejudice": "posters/pride-and-prejudice.jpg",
    "A Quiet Place": "posters/a-quiet-place.jpg",
    "The Others": "posters/the-others.jpg"
};

// Connect posters with movies
movies.forEach(movie => {
    movie.poster = posterFiles[movie.title] || "";
});
