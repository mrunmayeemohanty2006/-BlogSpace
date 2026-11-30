import React from 'react';
import { Link } from 'react-router-dom';

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

const calculateReadTime = (content = '') => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
};

const BlogCard = ({ blog }) => {
  const { _id, title, description, category, author, createdAt, content } = blog;

  return (
    <article className="blog-card">
      <div className="blog-card-meta">
        <span className="category-pill">{category}</span>
        <span className="read-time">{calculateReadTime(content || description)}</span>
      </div>

      <h2 className="blog-card-title">
        <Link to={`/blogs/${_id}`} className="blog-card-link">
          {title}
        </Link>
      </h2>

      <p className="blog-card-description">{description}</p>

      <div className="blog-card-footer">
        <div className="author-info">
          <div className="author-avatar">{author ? author[0].toUpperCase() : 'A'}</div>
          <span className="author-name">{author}</span>
        </div>
        <time className="post-date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
      </div>
    </article>
  );
};

export default BlogCard;
