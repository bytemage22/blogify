import './PostsFilter.css';

function PostsFilter() {
  return (
    <div className="posts-filter-section">
      <div className="posts-filter">
        <div className="filter-option selected">
          All
        </div>
        <div className="filter-option">
          Technology
        </div>
        <div className="filter-option">
          Productivity
        </div>
        <div className="filter-option">
          Design
        </div>
      </div>
    </div>
  )
}

export default PostsFilter;