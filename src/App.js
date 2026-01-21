import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import movies from "./movie";

function App() {
    return ( <
            Routes > { " " } { /* الصفحة الرئيسية: تعرض جميع الأفلام */ } { " " } <
            Route path = "/"
            element = { < MovieList movies = { movies }
                />} / > { /* صفحة تفاصيل الفيلم: description + trailer */ } { " " } <
                Route path = "/movie/:id"
                element = { < MovieDetails movies = { movies }
                    />} / >
                    <
                    /Routes>
                );
            }

            export default App;