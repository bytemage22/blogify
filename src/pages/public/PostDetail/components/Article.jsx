import './Article.css';
import Date from '../../../../components/Date';
import AuthorIcon from '../../../../assets/images/author.svg';
import PostImage from '../../../../assets/images/article-image.svg';

function Article({ post }) {
  return (
    <section className="content-section">
      <div className="post-content">

        <div className="post-categ">
          {post.category}
        </div>

        <h1 className="title">
          {post.title}
        </h1>

        <div className="date-n-author">
          <div className="author">
            <img src={AuthorIcon} alt="Author" />
            <span>{post.author}</span>
          </div>

          <Date date={post.createdAt} />
        </div>

        <img
          src={post.image || PostImage}
          className="post-image"
          alt={post.title}
        />

        <article>
          {post.content}
        </article>

      </div>
    </section>
  );
}

export default Article;