import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BlogDetails from './pages/BlogDetails';
import CreateBlog from './pages/CreateBlog';
import EditBlog from './pages/EditBlog';
import NotFound from './pages/NotFound';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 2, // 2 minutes cache freshness
      retry: 1
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blogs/:id" element={<BlogDetails />} />
              <Route path="/create" element={<CreateBlog />} />
              <Route path="/blogs/:id/edit" element={<EditBlog />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <footer className="global-footer">
            <div className="global-footer-inner">
              <div className="footer-brand">
                <span className="brand-mark small">B</span>
                <span className="brand-name">BlogSpace</span>
              </div>
              <p className="footer-copy">
                &copy; {new Date().getFullYear()} BlogSpace. An editorial MERN publication.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
