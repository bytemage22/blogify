import { Link } from 'react-router';

function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li>
          <Link to="/posts" className="nav-link">Posts</Link>
        </li>
        <li>
          <Link to="/auth">
            <button>Login</button>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar