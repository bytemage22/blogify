import { Link } from 'react-router';
import RightArrow from '../assets/images/right-link.svg';
import Date from './Date';

import './styles/PostCard.css';
import Thumbnail from '../assets/images/thumbnail.png';

function LatestPostCard() {
  return (
    <div className="post-card">
      <div className="category">Technology</div>

      <img src={Thumbnail} />
      <div className="card-bottom">
        <Date />
        <h3>The Future of Web Development</h3>
        <p>Exploring the latest trends and technologies shaping the future of web development in 2024.</p>
        <Link to="/post-details" className="read-more">
          <span>Read More</span>
          <img src={RightArrow} alt="->" />
        </Link>
      </div>
    </div>
  )
}

export default LatestPostCard