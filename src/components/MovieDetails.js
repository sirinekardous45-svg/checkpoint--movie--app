import { useParams, Link } from "react-router-dom";

function MovieDetails({ movies }) {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === Number(id));

    if (!movie) return <h2 > Movie not found < /h2>;

    return ( <
        div style = {
            { padding: "20px", textAlign: "center" } } >
        <
        h2 > { movie.title } < /h2> <
        p > { movie.description } < /p>

        <
        iframe width = "560"
        height = "315"
        src = { movie.trailer }
        title = "trailer"
        allowFullScreen style = {
            { margin: "20px 0" } } >
        < /iframe>

        <
        br / >
        <
        Link to = "/"
        style = {
            { marginTop: "20px", display: "inline-block" } } > ⬅Back to Home <
        /Link> <
        /div>
    );
}

export default MovieDetails;