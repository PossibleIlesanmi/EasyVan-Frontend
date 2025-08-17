import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaPlus, FaSignInAlt } from 'react-icons/fa';

function Header() {
  return (
    <header>
      <div className="container">
        <Link to="/" className="logo">
          Logo Here
        </Link>
        <nav>
          <Link to="/"><FaHome /> Home</Link>
          <Link to="/properties"><FaSearch /> Properties</Link>
          <Link to="/upload"><FaPlus /> Upload Property</Link>
          <Link to="/login"><FaSignInAlt /> Login</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;