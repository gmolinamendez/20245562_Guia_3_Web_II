import { useEffect, useState } from "react";
import { API_KEY } from "./useFetchMovies";

/**
 * @param {string} selectedId
 * @returns{Object} - Returns an object with
 * - movie: the details of the movie
 * - loading: if it's loading or not
 * - error: if there was an error or not 
*/

export function useFetchMovieDetails(selectedId) {
    // state to store details of the movie
    const [movie, setMovie] = useState({});
    // state to indicate if the request is loading or not
    const [isLoading, setIsLoading] = useState(false);
    // state to handle errors
    const [error, setError] = useState("");

    useEffect(() => {
        // if theres no ID, clean ts up
        if (!selectedId) {
            setMovie({});
            setError("");
            return;
        }

        /**
         * Asyncronic function that obtains details of the movie
         * @param {string} selectedId - ID of the movie 
         */
        async function fetchMovieDetails(selectedId) {
            try {
                setIsLoading(true); // activates the state of charge
                setError(null); // restars errors
                const response = await fetch(
                    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`
                );

                if (!response.ok) {
                    throw new Error("Error in charging the details of the movie");
                }

                const data = await response.json();

                setMovie(data);
            } catch (err) {
                setError(err.message);
                setMovie({});
            } finally {
                setIsLoading(false);
            }
        }

        fetchMovieDetails(selectedId);
    }, [selectedId]);

    return { movie, isLoading, error };
}