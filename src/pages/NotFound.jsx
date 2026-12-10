import { Link } from "react-router-dom";

function NotFound() {
  return (
    <header>
      <h1>404</h1>
      <p>Nie znaleziono takiej strony.</p>
      <Link to="/">Wróć na stronę główną</Link>
    </header>
  );
}

export default NotFound;