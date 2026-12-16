import { useState } from "react";

import PostHero from "./components/PostHero";
import PostsFilter from "./components/PostsFilter";
import PostCard from "../../../components/PostCard";
import usePosts from "../../../hooks/usePosts.js";
import './Posts.css';

function Posts() {
  const { posts, loading, error } = usePosts();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      post.title?.toLowerCase().includes(searchTerm) ||
      post.description?.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "All" ||
      post.category?.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <PostHero search={search} setSearch={setSearch} />

      <section>
        <PostsFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="post-container container">
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <PostCard key={post.id} postDetails={post} />
            ))
          ) : (
            <p>No posts found.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;