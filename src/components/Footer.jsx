import './styles/Footer.css';
import {Link} from 'react-router';

import Logo from '../assets/images/logo.svg';
import Twitter from '../assets/images/twitter.svg';
import GitHub from '../assets/images/github.svg';
import LinkedIn from '../assets/images/linkedin.svg';

function Footer() {
  return (
    <footer>
      <div className="footer container">
        <div className="footer-top">
          <div className="footer-logo">
            <Link to="/">
              <img src={Logo} />
            </Link>
            <p>Create, read, and inspire. Discover amazing stories <br/> written by talented creators from around the world.</p>
          </div>

          <div className="quick-links">
            <h3 className="h3">Quick Links</h3>
            <ul className="quick-links-list">
              <li>
                <Link to="/" className="quick-link">Home</Link>
              </li>
              <li>
                <Link to="/posts" className="quick-link">Posts</Link>
              </li>
              <li>
                <Link to="/auth" className="quick-link">Login</Link>
              </li>
            </ul>
          </div>

          <div className="social-media">
            <h3 className="h3">Connect</h3>
            <div>
              <a href="https://x.com">
                <img src={Twitter} alt="Twitter" />
              </a>
              <a href="https://github.com">
                <img src={GitHub} alt="Twitter" />
              </a>
              <a href="https://linkedin.com">
                <img src={LinkedIn} alt="Twitter" />
              </a>
            </div>
          </div>
        </div>

        <p className="copywrite">© 2025 Blogify. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer