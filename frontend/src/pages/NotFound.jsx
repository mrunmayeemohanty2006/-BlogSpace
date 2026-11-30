import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Story Not Found</h1>
        <p className="not-found-description">
          The page or article you are searching for may have been moved, renamed, or no longer exists in our journal.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            Back to Home Feed
          </Link>
          <Link to="/create" className="btn btn-secondary">
            Write a Story
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
