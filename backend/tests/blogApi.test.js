const request = require('supertest');
const app = require('../app');
const Blog = require('../models/Blog');

describe('Blog API Endpoints', () => {
  const sampleBlog = {
    title: 'Building Modern Web Applications',
    author: 'Alex Morgan',
    category: 'Technology',
    description: 'An architectural exploration of modern full-stack development.',
    content: 'Full stack development requires balancing frontend ergonomics and backend scalability.'
  };

  describe('POST /api/blogs (Create Blog)', () => {
    it('should create a blog post when valid data is provided', async () => {
      const res = await request(app)
        .post('/api/blogs')
        .send(sampleBlog);

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.title).toBe(sampleBlog.title);
      expect(res.body.author).toBe(sampleBlog.author);
      expect(res.body.category).toBe(sampleBlog.category);
      expect(res.body.description).toBe(sampleBlog.description);
      expect(res.body.content).toBe(sampleBlog.content);
      expect(res.body).toHaveProperty('createdAt');
      expect(res.body).toHaveProperty('updatedAt');

      // Verify in DB
      const dbBlog = await Blog.findById(res.body._id);
      expect(dbBlog).not.toBeNull();
      expect(dbBlog.title).toBe(sampleBlog.title);
    });

    it('should fail with 400 when required fields are missing', async () => {
      const res = await request(app)
        .post('/api/blogs')
        .send({
          title: 'Only Title'
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('success', false);
      expect(res.body).toHaveProperty('errors');
      expect(Array.isArray(res.body.errors)).toBe(true);
      expect(res.body.errors.some(e => e.field === 'author')).toBe(true);
      expect(res.body.errors.some(e => e.field === 'category')).toBe(true);
      expect(res.body.errors.some(e => e.field === 'description')).toBe(true);
      expect(res.body.errors.some(e => e.field === 'content')).toBe(true);
    });

    it('should fail with 400 when fields contain only whitespace', async () => {
      const res = await request(app)
        .post('/api/blogs')
        .send({
          title: '   ',
          author: 'Alex',
          category: 'Tech',
          description: 'Desc',
          content: 'Content'
        });

      expect(res.status).toBe(400);
      expect(res.body.errors.some(e => e.field === 'title')).toBe(true);
    });
  });

  describe('GET /api/blogs (Retrieve All & Filter)', () => {
    beforeEach(async () => {
      await Blog.create([
        {
          title: 'Mastering React 18',
          author: 'Jane Doe',
          category: 'React',
          description: 'Deep dive into concurrent mode and hooks.',
          content: 'React 18 introduces powerful features like useTransition and automatic batching.'
        },
        {
          title: 'Node.js Performance Optimization',
          author: 'John Smith',
          category: 'Backend',
          description: 'Tips for profiling and speeding up Node services.',
          content: 'Benchmarking event loop latency and memory allocation.'
        },
        {
          title: 'CSS Grid vs Flexbox',
          author: 'Jane Doe',
          category: 'Design',
          description: 'When to choose Grid and when to choose Flexbox.',
          content: 'Flexbox is one-dimensional while Grid handles 2D page layouts with precision.'
        }
      ]);
    });

    it('should retrieve all published blog posts sorted newest first', async () => {
      const res = await request(app).get('/api/blogs');

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(3);
    });

    it('should filter blog posts by search query matching title', async () => {
      const res = await request(app).get('/api/blogs?search=react');

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(1);
      expect(res.body[0].title).toBe('Mastering React 18');
    });

    it('should filter blog posts by category', async () => {
      const res = await request(app).get('/api/blogs?category=Design');

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(1);
      expect(res.body[0].title).toBe('CSS Grid vs Flexbox');
    });

    it('should return empty list when no matches are found', async () => {
      const res = await request(app).get('/api/blogs?search=NonExistentKeywordXYZ');

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(0);
    });
  });

  describe('GET /api/blogs/:id (Retrieve Single Blog)', () => {
    it('should retrieve a specific blog post by valid ID', async () => {
      const created = await Blog.create(sampleBlog);

      const res = await request(app).get(`/api/blogs/${created._id}`);

      expect(res.status).toBe(200);
      expect(res.body._id).toBe(created._id.toString());
      expect(res.body.title).toBe(sampleBlog.title);
      expect(res.body.content).toBe(sampleBlog.content);
    });

    it('should return 404 if blog ID does not exist', async () => {
      const nonExistentId = '654321654321654321654321';
      const res = await request(app).get(`/api/blogs/${nonExistentId}`);

      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('success', false);
      expect(res.body.message).toContain('not found');
    });

    it('should return 400 for invalid MongoDB ID format', async () => {
      const res = await request(app).get('/api/blogs/not-a-valid-id');

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('success', false);
      expect(res.body.message).toContain('Invalid blog ID');
    });
  });

  describe('PUT /api/blogs/:id (Update Blog)', () => {
    it('should update an existing blog post when valid data is provided', async () => {
      const created = await Blog.create(sampleBlog);

      const updatedPayload = {
        title: 'Updated Modern Web Applications',
        author: 'Alex Morgan Jr.',
        category: 'Architecture',
        description: 'An updated deep dive.',
        content: 'Revised content for 2026.'
      };

      const res = await request(app)
        .put(`/api/blogs/${created._id}`)
        .send(updatedPayload);

      expect(res.status).toBe(200);
      expect(res.body.title).toBe(updatedPayload.title);
      expect(res.body.author).toBe(updatedPayload.author);
      expect(res.body.category).toBe(updatedPayload.category);
      expect(res.body.description).toBe(updatedPayload.description);
      expect(res.body.content).toBe(updatedPayload.content);

      // Verify DB reflects updates
      const inDb = await Blog.findById(created._id);
      expect(inDb.title).toBe(updatedPayload.title);
    });

    it('should return 400 when updating with invalid data', async () => {
      const created = await Blog.create(sampleBlog);

      const res = await request(app)
        .put(`/api/blogs/${created._id}`)
        .send({
          title: ''
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('errors');
    });

    it('should return 404 when updating non-existent blog', async () => {
      const nonExistentId = '654321654321654321654321';
      const res = await request(app)
        .put(`/api/blogs/${nonExistentId}`)
        .send(sampleBlog);

      expect(res.status).toBe(404);
    });

    it('should return 400 when updating with invalid ID format', async () => {
      const res = await request(app)
        .put('/api/blogs/invalid-id')
        .send(sampleBlog);

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('Invalid blog ID');
    });
  });

  describe('DELETE /api/blogs/:id (Delete Blog)', () => {
    it('should delete an existing blog post and return confirmation', async () => {
      const created = await Blog.create(sampleBlog);

      const res = await request(app).delete(`/api/blogs/${created._id}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('success', true);
      expect(res.body.message).toContain('deleted successfully');
      expect(res.body.id).toBe(created._id.toString());

      // Verify deletion in DB
      const inDb = await Blog.findById(created._id);
      expect(inDb).toBeNull();
    });

    it('should return 404 when deleting non-existent blog', async () => {
      const nonExistentId = '654321654321654321654321';
      const res = await request(app).delete(`/api/blogs/${nonExistentId}`);

      expect(res.status).toBe(404);
    });

    it('should return 400 when deleting with invalid ID format', async () => {
      const res = await request(app).delete('/api/blogs/123-bad-id');

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('Invalid blog ID');
    });
  });
});
