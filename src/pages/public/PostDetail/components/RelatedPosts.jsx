import './RelatedPosts.css';
import RelatedPost from '../../../../components/PostCard';

function RelatedPosts({ posts }) {
  return (
    <section className="related-posts-section">
      <div className="related-posts">
        <h2>Related Posts</h2>

        <div className="related-posts-container">
          {posts.length > 0 ? (
            posts.map(post => (
              <RelatedPost
                key={post.id}
                postDetails={post}
              />
            ))
          ) : (
            <p>No related posts available.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default RelatedPosts;