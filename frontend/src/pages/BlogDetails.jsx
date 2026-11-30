import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogService } from '../api/blogService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmationDialog from '../components/ConfirmationDialog';

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
};

const calculateReadTime = (content = '') => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
};

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [actionError, setActionError] = useState('');

  const {
    data: blog,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => blogService.getBlogById(id),
    retry: 1
  });

  const deleteMutation = useMutation({
    mutationFn: () => blogService.deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      navigate('/', { replace: true });
    },
    onError: (err) => {
      setActionError(err.message || 'Failed to delete story');
      setShowDeleteModal(false);
    }
  });

  if (isLoading) {
    return (
      <div className="page-container">
        <Loading message="Loading article..." />
      </div>
    );
  }

  if (isError || !blog) {
    return (
      <div className="page-container">
        <div className="back-navigation">
          <Link to="/" className="back-link">
            ← Back to all stories
          </Link>
        </div>
        <ErrorMessage
          message={error?.message || 'The requested story could not be found.'}
          onRetry={refetch}
        />
      </div>
    );
  }

  // Format multi-line content cleanly into paragraphs
  const paragraphs = blog.content
    ? blog.content.split(/\n\s*\n/).filter((p) => p.trim())
    : [];

  return (
    <article className="blog-details-page">
      <div className="page-container">
        {/* Top Navigation */}
        <div className="details-top-bar">
          <Link to="/" className="back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to Stories
          </Link>

          <div className="story-actions">
            <Link to={`/blogs/${blog._id}/edit`} className="btn btn-secondary btn-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              Edit
            </Link>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => setShowDeleteModal(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
              Delete
            </button>
          </div>
        </div>

        {actionError && (
          <div className="alert alert-error" role="alert">
            {actionError}
          </div>
        )}

        {/* Article Header */}
        <header className="article-header">
          <div className="article-meta-top">
            <span className="category-pill">{blog.category}</span>
            <span className="read-time">{calculateReadTime(blog.content)}</span>
          </div>

          <h1 className="article-title">{blog.title}</h1>

          <p className="article-lead">{blog.description}</p>

          <div className="article-byline">
            <div className="author-avatar large">
              {blog.author ? blog.author[0].toUpperCase() : 'A'}
            </div>
            <div className="byline-details">
              <div className="author-name">{blog.author}</div>
              <div className="publish-meta">
                <time dateTime={blog.createdAt}>{formatDate(blog.createdAt)}</time>
                {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
                  <span className="updated-note"> · Updated {formatDate(blog.updatedAt)}</span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="article-body">
          {paragraphs.length > 0 ? (
            paragraphs.map((para, idx) => (
              <p key={idx} className="article-paragraph">
                {para}
              </p>
            ))
          ) : (
            <p className="article-paragraph">{blog.content}</p>
          )}
        </div>

        {/* Footer Navigation */}
        <footer className="article-footer">
          <div className="footer-nav-box">
            <div>
              <span className="footer-category-tag">Published in {blog.category}</span>
              <p className="footer-tagline">Enjoyed this perspective? Explore more writing in BlogSpace.</p>
            </div>
            <Link to="/" className="btn btn-secondary">
              Browse More Stories
            </Link>
          </div>
        </footer>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationDialog
        isOpen={showDeleteModal}
        title="Delete Story"
        message={`Are you sure you want to delete "${blog.title}"? This action cannot be undone.`}
        confirmLabel="Yes, Delete Story"
        cancelLabel="Keep Story"
        onConfirm={() => deleteMutation.mutate()}
        onCancel={() => setShowDeleteModal(false)}
        isConfirming={deleteMutation.isPending}
      />
    </article>
  );
};

export default BlogDetails;
