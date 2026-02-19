
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { BlogList } from './pages/BlogList';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { VideoGallery } from './pages/VideoGallery';

/**
 * Using MemoryRouter instead of HashRouter or BrowserRouter.
 * This is necessary in environments where the app is served from a 'blob:' URL,
 * as browsers often block script-based navigation (Location.assign/href) on such origins.
 * MemoryRouter keeps the navigation state internal to React and doesn't touch the address bar.
 */
const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPostDetail />} />
          <Route path="/videos" element={<VideoGallery />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
