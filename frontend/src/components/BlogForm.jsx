import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SUGGESTED_CATEGORIES = [
  'Technology',
  'Design',
  'Engineering',
  'Programming',
  'Lifestyle',
  'Tutorials',
  'Career',
  'Science'
];

const BlogForm = ({
  initialValues = {
    title: '',
    author: '',
    category: '',
    description: '',
    content: ''
  },
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Publish Story',
  formTitle = 'Write a New Story'
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData(initialValues);
    }
  }, [initialValues]);

  const validate = (data) => {
    const newErrors = {};

    if (!data.title || !data.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (data.title.trim().length > 200) {
      newErrors.title = 'Title must be under 200 characters';
    }

    if (!data.author || !data.author.trim()) {
      newErrors.author = 'Author name is required';
    } else if (data.author.trim().length > 100) {
      newErrors.author = 'Author name must be under 100 characters';
    }

    if (!data.category || !data.category.trim()) {
      newErrors.category = 'Category is required';
    } else if (data.category.trim().length > 50) {
      newErrors.category = 'Category must be under 50 characters';
    }

    if (!data.description || !data.description.trim()) {
      newErrors.description = 'Short description is required';
    } else if (data.description.trim().length > 500) {
      newErrors.description = 'Description must be under 500 characters';
    }

    if (!data.content || !data.content.trim()) {
      newErrors.content = 'Full blog content is required';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validationErrors = validate(formData);
    if (validationErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validationErrors[name] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      title: true,
      author: true,
      category: true,
      description: true,
      content: true
    });

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h1 className="form-title">{formTitle}</h1>
        <p className="form-subtitle">Share your perspective, research, or guide with the world.</p>
      </div>

      {/* Title */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Blog Title <span className="required-indicator">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className={`form-input title-input ${errors.title && touched.title ? 'is-invalid' : ''}`}
          placeholder="e.g. Modern Full-Stack Architecture in 2026"
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={200}
        />
        <div className="field-meta">
          {errors.title && touched.title ? (
            <span className="field-error">{errors.title}</span>
          ) : (
            <span className="field-hint">A compelling, descriptive headline.</span>
          )}
          <span className="char-count">{formData.title.length}/200</span>
        </div>
      </div>

      <div className="form-row">
        {/* Author */}
        <div className="form-group">
          <label htmlFor="author" className="form-label">
            Author Name <span className="required-indicator">*</span>
          </label>
          <input
            type="text"
            id="author"
            name="author"
            className={`form-input ${errors.author && touched.author ? 'is-invalid' : ''}`}
            placeholder="e.g. Sarah Jenkins"
            value={formData.author}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={100}
          />
          {errors.author && touched.author && (
            <span className="field-error">{errors.author}</span>
          )}
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category <span className="required-indicator">*</span>
          </label>
          <div className="category-input-wrapper">
            <input
              type="text"
              id="category"
              name="category"
              list="categories-list"
              className={`form-input ${errors.category && touched.category ? 'is-invalid' : ''}`}
              placeholder="e.g. Technology"
              value={formData.category}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={50}
            />
            <datalist id="categories-list">
              {SUGGESTED_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
          </div>
          {errors.category && touched.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>
      </div>

      {/* Short Description */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Short Description <span className="required-indicator">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className={`form-textarea ${errors.description && touched.description ? 'is-invalid' : ''}`}
          placeholder="A brief 1-2 sentence overview summarizing what readers will learn..."
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={500}
        />
        <div className="field-meta">
          {errors.description && touched.description ? (
            <span className="field-error">{errors.description}</span>
          ) : (
            <span className="field-hint">Appears on story cards and feed previews.</span>
          )}
          <span className="char-count">{formData.description.length}/500</span>
        </div>
      </div>

      {/* Content */}
      <div className="form-group">
        <label htmlFor="content" className="form-label">
          Full Story Content <span className="required-indicator">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          rows={12}
          className={`form-textarea content-textarea ${errors.content && touched.content ? 'is-invalid' : ''}`}
          placeholder="Tell your story here. Use blank lines to separate paragraphs..."
          value={formData.content}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <div className="field-meta">
          {errors.content && touched.content ? (
            <span className="field-error">{errors.content}</span>
          ) : (
            <span className="field-hint">Supports multi-paragraph editorial formatting.</span>
          )}
          <span className="char-count">
            {formData.content.trim().split(/\s+/).filter(Boolean).length} words
          </span>
        </div>
      </div>

      {/* Form Action Buttons */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="btn-spinner" aria-hidden="true"></span>
              Saving...
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
};

export default BlogForm;
