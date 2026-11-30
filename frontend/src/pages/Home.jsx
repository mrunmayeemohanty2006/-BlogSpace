import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { blogService } from '../api/blogService';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const CATEGORIES = [
  'All',
  'Technology',
  'Design',
  'Engineering',
  'Programming',
  'Lifestyle',
  'Tutorials',
  'Career',
  'Science'
];

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Debounce search input by 300ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const {
    data: blogs = [],
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['blogs', { search: debouncedSearch, category: selectedCategory }],
    queryFn: () => blogService.getBlogs({ search: debouncedSearch, category: selectedCategory })
  });

  const clearFilters = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setSelectedCategory('All');
  };

  const isFiltered = Boolean(debouncedSearch || selectedCategory !== 'All');

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">Curated Publication</div>
          <h1 className="hero-title">
            Words that shape <span className="highlight-text">ideas</span> and craft.
          </h1>
          <p className="hero-description">
            Welcome to BlogSpace — a modern editorial journal dedicated to deep dives, engineering insights, design philosophies, and personal reflections.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="feed-controls-section">
        <div className="controls-row">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search stories by title..."
          />
        </div>

        <div className="controls-row">
          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </section>

      {/* Blog Feed / Listing */}
      <section className="feed-section">
        <div className="feed-header">
          <h2 className="feed-title">
            {selectedCategory === 'All' ? 'Latest Stories' : `${selectedCategory} Stories`}
          </h2>
          {!isLoading && !isError && (
            <span className="feed-count">
              {blogs.length} {blogs.length === 1 ? 'story' : 'stories'} published
            </span>
          )}
        </div>

        {isLoading && <Loading message="Fetching published stories..." />}

        {isError && (
          <ErrorMessage
            message={error?.message || 'Failed to fetch stories from the server.'}
            onRetry={refetch}
          />
        )}

        {!isLoading && !isError && blogs.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <h3 className="empty-title">
              {isFiltered ? 'No stories match your criteria' : 'No stories published yet'}
            </h3>
            <p className="empty-description">
              {isFiltered
                ? 'Try searching with different terms or selecting a different category.'
                : 'Be the first writer to publish an insightful piece on BlogSpace.'}
            </p>
            <div className="empty-actions">
              {isFiltered ? (
                <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                  Clear Filters
                </button>
              ) : (
                <Link to="/create" className="btn btn-primary">
                  Publish Your First Story
                </Link>
              )}
            </div>
          </div>
        )}

        {!isLoading && !isError && blogs.length > 0 && (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
