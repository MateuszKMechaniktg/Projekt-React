import { NavLink } from "react-router-dom";
import { FaGamepad, FaStar } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/Navbar.css";

function Navbar() {
    const { favorites } = useFavorites();

    return (
        <nav className="navbar">
            <NavLink to="/" className="logo"> <FaGamepad /> GameFinder </NavLink>

            <div className="nav-links">
                <NavLink to="/search"> <FaMagnifyingGlass /> Wyszukiwarka</NavLink>
                <NavLink to="/favorites"> <FaStar /> Ulubione ({favorites.length})</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;