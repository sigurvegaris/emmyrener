import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import GuidesPage from './pages/GuidesPage';
import RetreatsPage from './pages/RetreatsPage';
import RetreatThanksPage from './pages/RetreatThanksPage';
import RecommendationsPage from './pages/RecommendationsPage';
import CollabsPage from './pages/CollabsPage';
import ContactPage from './pages/ContactPage';
import './styles/global.css';
import './styles/site.css';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Switching pages inside the site: if the new page's photos on screen aren't loaded yet,
// bring back the loading screen from public/index.html until they are, so nothing pops in.
function RouteLoader() {
  const { pathname } = useLocation();
  const first = React.useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const el = document.getElementById('emmy-loader');
    if (!el) return undefined;
    let cancelled = false;
    let shown = false;
    let showTimer;
    let capTimer;
    const hide = () => {
      clearTimeout(showTimer); clearTimeout(capTimer);
      if (shown) { el.classList.remove('el-again'); shown = false; }
    };
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => {
      if (cancelled) return;
      const vh = window.innerHeight * 1.2;
      const urls = new Set();
      document.querySelectorAll('#root img').forEach((img) => {
        const r = img.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0 && !img.complete) urls.add(img.currentSrc || img.src);
      });
      document.querySelectorAll('#root [style*="background-image"]').forEach((node) => {
        const r = node.getBoundingClientRect();
        const m = /url\(["']?([^"')]+)["']?\)/.exec(node.style.backgroundImage);
        if (m && r.top < vh && r.bottom > 0) urls.add(m[1]);
      });
      let left = 0;
      const done = () => { left -= 1; if (left <= 0) hide(); };
      urls.forEach((u) => {
        const im = new Image();
        im.src = u;
        if (im.complete) return;
        left += 1;
        im.onload = done; im.onerror = done;
      });
      if (!left) return;
      showTimer = setTimeout(() => { el.classList.add('el-again'); shown = true; }, 120);
      capTimer = setTimeout(hide, 6000);
    }));
    return () => { cancelled = true; cancelAnimationFrame(raf); hide(); };
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <RouteLoader />
      <div style={{ minHeight: '100vh' }}>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/retreats" element={<RetreatsPage />} />
          <Route path="/retreats/merci" element={<RetreatThanksPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/collabs" element={<CollabsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;