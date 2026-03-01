import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div className="post-card">
      <Link to={`/thread/${post.id}`}>
        <h3>{post.title}</h3>
      </Link>
      <p>By {post.author}</p>
      <small>{post.category}</small>
    </div>
  );
}

export default PostCard;