import "../styles/footer.css";
function Footer() {
    return (
        <footer>
            <p className="footer-title">GameFinder - katalog gier</p>

            <p className="footer-info">
                Dane o grach pochodzą z{" "}
                <a href="https://rawg.io" target="_blank" rel="noreferrer">RAWG</a>
            </p>
        </footer>
    );
}

export default Footer;