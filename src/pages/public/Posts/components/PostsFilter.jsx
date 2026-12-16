import './PostsFilter.css';

function PostsFilter({ selectedCategory, setSelectedCategory }) {
  const categories = [
    'All',
    'Technology',
    'Productivity',
    'Design'
  ];

  return (
    <div className="posts-filter-section">
      <div className="posts-filter">
        {categories.map(category => (
          <div
            key={category}
            className={`filter-option ${
              selectedCategory === category ? 'selected' : ''
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PostsFilter;