import './RelatedPosts.css';
import RelatedPost from '../../../../components/PostCard';

function RelatedPosts() {
  return (
    <section className="related-posts-section">
      <div className="related-posts">
        <h2>Related Posts</h2>

        <div className="related-posts-container">
          <RelatedPost />
        </div>
      </div>
    </section>
  )
}

export default RelatedPosts