import React from 'react';

const Loading = ({ message = 'Loading stories...' }) => {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="loading-spinner"></div>
      <p className="loading-text">{message}</p>
    </div>
  );
};

export default Loading;
