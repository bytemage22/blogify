import './LatestPosts.css'
import LatestPostCard from '../../../../components/PostCard';
import ViewAllIcon from '../../../../assets/images/view-all-icon.svg';
import { Link } from 'react-router';

function LatestPosts() {
  return (
    <section className="latest-posts-section">
      <div className="latest-posts container">
        <div className="latest-header">
          <div className="latest-header-left">
            <h2>Latest Posts</h2>
            <span>Check out our most recent articles</span>
          </div>
          <button className="view-all">
            <Link to="/posts" className="posts-link">
              View All
              <img src={ViewAllIcon} />
            </Link>
          </button>
        </div>

        <div className="latest-post-card-container">
          <LatestPostCard />
        </div>
      </div>
    </section>
  )
}

export default LatestPosts;