import MovieCard from "./MovieCard";

function MovieList({ movies }) {
    return ( <
        div style = {
            {
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                padding: "20px",
                justifyContent: "center",
            }
        } >
        {
            movies.map((movie) => ( <
                MovieCard key = { movie.id }
                movie = { movie }
                />
            ))
        } <
        /div>
    );
}

export default MovieList;