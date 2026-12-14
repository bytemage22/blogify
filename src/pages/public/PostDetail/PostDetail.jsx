import './PostDetail.css';
import LeftArrow from '../../../assets/images/left-arrow.svg';
import { Link } from 'react-router-dom';
import Article from './components/Article';
import RelatedPosts from './components/RelatedPosts';

function PostDetail() {
  return (
    <>
      <div className="container post-details">
        <Link to="/posts" className="link">
          <button className="to-posts-button">
            <img src={LeftArrow} alt="<-" />
            <span>Back to Posts</span>
          </button>
        </Link>

        <Article />

      </div>
      <RelatedPosts />
    </>
  )
}

export default PostDetail