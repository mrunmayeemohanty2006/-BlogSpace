import axiosClient from './axiosClient';

/**
 * Service methods for Blog CRUD operations and health check
 */
export const blogService = {
  /**
   * Retrieve all blog posts with optional search and category filters
   * @param {Object} params - { search, category }
   */
  async getBlogs(params = {}) {
    const cleanParams = {};
    if (params.search && params.search.trim()) {
      cleanParams.search = params.search.trim();
    }
    if (params.category && params.category !== 'All') {
      cleanParams.category = params.category;
    }
    const response = await axiosClient.get('/blogs', { params: cleanParams });
    return response.data;
  },

  /**
   * Retrieve a specific blog post by ID
   * @param {string} id
   */
  async getBlogById(id) {
    const response = await axiosClient.get(`/blogs/${id}`);
    return response.data;
  },

  /**
   * Create a new blog post
   * @param {Object} blogData - { title, author, category, description, content }
   */
  async createBlog(blogData) {
    const response = await axiosClient.post('/blogs', blogData);
    return response.data;
  },

  /**
   * Update an existing blog post
   * @param {string} id
   * @param {Object} blogData - { title, author, category, description, content }
   */
  async updateBlog(id, blogData) {
    const response = await axiosClient.put(`/blogs/${id}`, blogData);
    return response.data;
  },

  /**
   * Delete a blog post by ID
   * @param {string} id
   */
  async deleteBlog(id) {
    const response = await axiosClient.delete(`/blogs/${id}`);
    return response.data;
  },

  /**
   * Get server health status
   */
  async getHealth() {
    const response = await axiosClient.get('/health');
    return response.data;
  }
};
