import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogService } from '../api/blogService';
import BlogForm from '../components/BlogForm';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [submitError, setSubmitError] = useState('');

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

  const updateMutation = useMutation({
    mutationFn: (updatedData) => blogService.updateBlog(id, updatedData),
    onSuccess: (updated) => {
      // Invalidate both the list and the single post
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      queryClient.invalidateQueries({ queryKey: ['blog', id] });
      // Redirect to the updated blog post
      navigate(`/blogs/${id}`);
    },
    onError: (err) => {
      setSubmitError(err.message || 'Failed to update blog post. Please check the fields and try again.');
    }
  });

  if (isLoading) {
    return (
      <div className="page-container form-page-container">
        <Loading message="Loading existing story..." />
      </div>
    );
  }

  if (isError || !blog) {
    return (
      <div className="page-container form-page-container">
        <ErrorMessage
          message={error?.message || 'Could not load the story for editing.'}
          onRetry={refetch}
        />
      </div>
    );
  }

  const initialValues = {
    title: blog.title || '',
    author: blog.author || '',
    category: blog.category || '',
    description: blog.description || '',
    content: blog.content || ''
  };

  const handleSubmit = (formData) => {
    setSubmitError('');
    updateMutation.mutate(formData);
  };

  return (
    <div className="page-container form-page-container">
      {submitError && (
        <div className="alert alert-error" role="alert">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span>{submitError}</span>
        </div>
      )}

      <BlogForm
        formTitle="Edit Story"
        submitLabel="Save Changes"
        initialValues={initialValues}
        onSubmit={handleSubmit}
        isSubmitting={updateMutation.isPending}
      />
    </div>
  );
};

export default EditBlog;
