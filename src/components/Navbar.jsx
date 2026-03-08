import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {

    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link to="/" className="navbar-brand">
                    User Dashboard
                </Link>

                <button
                    className="btn btn-outline-light"
                    onClick={toggleTheme}
                >
                    {theme === "light" ? "🌙 Dark" : "☀ Light"}
                </button>

            </div>

        </nav>
    );
}