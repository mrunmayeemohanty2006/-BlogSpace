import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { blogService } from '../api/blogService';
import BlogForm from '../components/BlogForm';

const CreateBlog = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [submitError, setSubmitError] = useState('');

  const createMutation = useMutation({
    mutationFn: blogService.createBlog,
    onSuccess: (newBlog) => {
      // Invalidate blogs query so feed updates immediately
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      // Redirect to the newly created blog post
      navigate(`/blogs/${newBlog._id}`);
    },
    onError: (err) => {
      setSubmitError(err.message || 'Failed to create blog post. Please check the fields and try again.');
    }
  });

  const handleSubmit = (formData) => {
    setSubmitError('');
    createMutation.mutate(formData);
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
        formTitle="Write a New Story"
        submitLabel="Publish Story"
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
      />
    </div>
  );
};

export default CreateBlog;
