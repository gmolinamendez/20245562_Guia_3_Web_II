import { useEffect, useState } from "react";

export const API_KEY = "6637f8b2";

/**
 * @param {string} query
 * @returns {Object}
 *  - movies Lista de peliculas que he ecnontrado
 * - loading Si esta cargando o no
 * - error Si ha habido un error o no
 */

export function useFetchMovies(query) {
    // esto se usa para almacenar las peliculas obtenidas
    const [movies, setMovies] = useState([]);

    // esto es para indicar si la solicitud se pidio o no
    const [isLoading, setIsLoading] = useState(false);

    // estado para manejar los errores
    const [error, setError] = useState("");

    useEffect(() => {
        if (query.length < 3) {
            setMovies([]);
            setError("");
            return;
        }

        const controller = new AbortController();

        async function fetchMovies() {
            try {
                setIsLoading(true);
                setError("");
                // petition to the OMDB API with the key and the query, etc. etc.
                const response = await fetch(
                    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`,
                    { signal: controller.signal }
                );
                // verifies if the HTTP is good
                if (!response.ok) {
                    throw new Error("Error in getting the movies");
                }

                const data = await response.json();
                // if the API responds in an error, throws an exception
                if (data.Response === "false") {
                    throw new Error(data.Error || "Couldn't find results");
                }
                // saves movies in the state
                setMovies(data.Search || []);
            } catch (err) {
                if (err.name === "AbortError") return;
                // this is to handle errors, saves the msg of the error and cleans the list of movies
                setError(err.message);
                setMovies([]);
            } finally {
                setIsLoading(false);
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [query]);

    return { movies, isLoading, error };
}

