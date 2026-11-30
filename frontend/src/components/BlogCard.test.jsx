import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import BlogCard from './BlogCard';

describe('BlogCard Component', () => {
  const mockBlog = {
    _id: '12345',
    title: 'Testing in Modern React',
    description: 'A comprehensive guide to frontend testing.',
    category: 'Engineering',
    author: 'Sarah Jenkins',
    createdAt: '2026-11-22T10:00:00.000Z',
    content: 'Full content of the blog post with enough words to estimate reading time.'
  };

  it('renders blog title, author, category, and description', () => {
    render(
      <BrowserRouter>
        <BlogCard blog={mockBlog} />
      </BrowserRouter>
    );

    expect(screen.getByText('Testing in Modern React')).toBeInTheDocument();
    expect(screen.getByText('Sarah Jenkins')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
    expect(screen.getByText('A comprehensive guide to frontend testing.')).toBeInTheDocument();
  });

  it('links to the correct details page', () => {
    render(
      <BrowserRouter>
        <BlogCard blog={mockBlog} />
      </BrowserRouter>
    );

    const link = screen.getByRole('link', { name: /testing in modern react/i });
    expect(link).toHaveAttribute('href', '/blogs/12345');
  });
});
