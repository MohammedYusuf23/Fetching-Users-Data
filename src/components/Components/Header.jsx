import { Link } from 'react-router-dom';
// import './Header.css';
import '../Styles/Header.css'

export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <a href="/">
          <h2 className="logo">Fetching Data</h2>
        </a>

        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/rqusers">Users Details</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
