import PostHero from "./components/PostHero"
import PostsFilter from "./components/PostsFilter"
import PostCard from "../../../components/PostCard";
import './Posts.css';

function Posts() {
  return (
    <>
      <PostHero />

      <section>
        <PostsFilter />

        <div className="post-container container">
          <PostCard />
        </div>
      </section>
    </>
  )
}

export default Posts