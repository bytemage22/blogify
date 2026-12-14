import '../components/styles/Header.css';
import Navbar from './Navbar';

import { Link } from 'react-router';

import Logo from '../assets/images/logo.svg';

function Header() {
  return (
    <header>
      <div className="header container">
        <Link to="/">
          <img src={Logo} alt="Blogify" />
        </Link>

        <Navbar />
      </div>
    </header>
  )
}

export default Header