import './Article.css';
import Date from '../../../../components/Date';
import AuthorIcon from '../../../../assets/images/author.svg';
import PostImage from '../../../../assets/images/article-image.svg';

function Article() {
  return (
    <section className="content-section">
      <div className="post-content">
        <div className="post-categ">
          Technology
        </div>

        <h1 className="title">The Future of Web Development</h1>

        <div className="date-n-author">
          <div className="author">
            <img src={AuthorIcon} />
            <span>John Doe</span>
          </div>
          <Date />
        </div>

        <img src={PostImage} className="post-image" />

        <article>
          <p>The landscape of web development is constantly evolving, and 2024 promises to bring exciting new changes that will shape how we build and interact with web applications.</p>

          <h2>Modern Frameworks and Tools</h2>
          <p>The rise of modern frameworks like React, Vue, and Svelte has revolutionized how developers approach building interfaces. These tools provide powerful abstractions that make it easier to create complex, interactive applications while maintaining clean and maintainable code.</p>

          <h2>Performance and User Experience</h2>
          <p>Web performance has become more critical than ever. Users expect lightning-fast load times and smooth interactions. Modern web development focuses heavily on optimizing performance through techniques like code splitting, lazy loading, and efficient caching strategies.</p>

          <h2>The Rise of AI Integration</h2>
          <p>Artificial intelligence is becoming increasingly integrated into web applications, from chatbots and recommendation systems to advanced analytics and personalization features. This trend is only expected to grow as AI technologies become more accessible.</p>

          <h2>Web3 and Decentralization</h2>
          <p>The concept of Web3 and decentralized applications is gaining traction. Blockchain technology is being explored for various use cases beyond cryptocurrency, including identity management, content distribution, and more.</p>

          <h2>Conclusion</h2>
          <p>The future of web development is bright and full of possibilities. By staying up-to-date with the latest technologies and best practices, developers can create amazing experiences that push the boundaries of what's possible on the web.</p>
        </article>
      </div>
    </section>
  )
}

export default Article