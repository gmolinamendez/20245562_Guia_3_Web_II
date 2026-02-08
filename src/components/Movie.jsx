/**
 * - Component that displays movie details
 *  @param {Object[]} movies - List of movies to render
 *  @param {string} onSelectMovie - Function that executes when selecting a movie
*/

export const MovieList = ({ movies, onSelectMovie }) => {
    return (
        <ul className="list list-movies">
            {movies?.map((movie) => (
                <Movie
                    key={movie.imdbID}
                    movie={movie}
                    onSelectMovie={onSelectMovie}
                />
            ))}
        </ul>
    )
}

/**
 * - Component that displays basic movie details
 *  @param {Object} movie - Movie data
 *  @param {Function} onSelectMovie - Function that executes when clicking a movie
*/

export const Movie = ({ movie, onSelectMovie }) => {
    return (
        <li onClick={() => onSelectMovie(movie.imdbID)}>
            <img src={movie.Poster} alt={`${movie.Title} poster`} />
            <h3>{movie.Title}</h3>
            <div>
                <p>
                    <span>&#x1F5D3;</span>
                    <span>{movie.Year}</span>
                </p>
            </div>
        </li>
    )
}