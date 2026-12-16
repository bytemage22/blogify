import './PostHero.css';

function PostHero({ search, setSearch }) {
  return (
    <section className="post-hero-section">
      <h1>Explore Our Posts</h1>
      <p>Discover amazing content from talented writers across various topics</p>

      <input
        type="search"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </section>
  );
}

export default PostHero;