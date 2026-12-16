import './PostDetail.css';
import LeftArrow from '../../../assets/images/left-arrow.svg';
import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Article from './components/Article';
import RelatedPosts from './components/RelatedPosts';

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchPost() {
      try {
        setLoading(true);

        const response = await fetch(
          `https://blogify-oquvchi.vercel.app/api/posts/${id}/`
        );

        if (!response.ok) {
          throw new Error('Post not found');
        }

        const data = await response.json();

        if (!ignore) {
          setPost(data.post);
          setRelatedPosts(data.related || []);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchPost();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <>
      <div className="container post-details">
        <Link to="/posts" className="link">
          <button className="to-posts-button">
            <img src={LeftArrow} alt="Back" />
            <span>Back to Posts</span>
          </button>
        </Link>

        <Article post={post} />
      </div>

      <RelatedPosts posts={relatedPosts} />
    </>
  );
}

export default PostDetail;