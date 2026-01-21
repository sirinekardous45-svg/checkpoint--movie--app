import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return ( <
        div style = {
            {
                border: "1px solid #ccc",
                borderRadius: "10px",
                width: "200px",
                textAlign: "center",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                transition: "transform 0.2s",
                cursor: "pointer",
            }
        }
        onMouseEnter = {
            (e) => (e.currentTarget.style.transform = "scale(1.05)") }
        onMouseLeave = {
            (e) => (e.currentTarget.style.transform = "scale(1)") } >
        <
        img src = { movie.posterURL }
        alt = { movie.title }
        style = {
            {
                width: "100%",
                borderTopLeftRadius: "10px",
                borderTopRightRadius: "10px",
            }
        }
        /> <
        h3 > { movie.title } < /h3> <
        Link to = { `/movie/${movie.id}` }
        style = {
            {
                textDecoration: "none",
                color: "blue",
                display: "block",
                marginBottom: "10px",
            }
        } >
        View Details <
        /Link> <
        /div>
    );
}

export default MovieCard;