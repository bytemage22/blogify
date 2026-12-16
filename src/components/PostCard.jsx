import RightArrow from '../assets/images/right-link.svg';
import Date from './Date';
import { useNavigate } from 'react-router-dom';

import './styles/PostCard.css';

function LatestPostCard({postDetails}) {
  console.log(postDetails);
  const {id, title, category, createdAt, excerpt, image} = postDetails;
  const navigate = useNavigate();
  return (
    <div className="post-card">
      <div className="category">{category}</div>

      <img className="post-card-image" src={image} />
      <div className="card-bottom">
        <Date date={createdAt} />
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <div onClick={() => navigate(`/posts/${id}`)} className="read-more">
          <span>Read More</span>
          <img src={RightArrow} alt="->" />
        </div>
      </div>
    </div>
  )
}

export default LatestPostCard