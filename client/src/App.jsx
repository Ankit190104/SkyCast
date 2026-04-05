import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { UnitsProvider } from './context/UnitsContext';
import LoadingSkeleton from './components/LoadingSkeleton';
import Footer from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const Details = lazy(() => import('./pages/Details'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <UnitsProvider>
          <Router>
            <div className="d-flex flex-column min-vh-100">
              {/* Sticky Navbar */}
              <nav className="glass-card sticky-top" style={{ 
                zIndex: 1030, 
                top: 0, 
                margin: 0, 
                borderRadius: '0 0 24px 24px',
                backdropFilter: 'blur(20px)'
              }}>
                <div className="container">
                  <div className="d-flex justify-content-between align-items-center py-3">
                    <Link to="/" className="text-decoration-none text-white fs-4 fw-bold">
                      🌤️ SkyCast
                    </Link>
                    <div className="d-flex gap-3">
                      <Link to="/" className="text-white text-decoration-none">Home</Link>
                      <Link to="/details" className="text-white text-decoration-none">Details</Link>
                      <Link to="/favorites" className="text-white text-decoration-none">Favorites</Link>
                      <Link to="/settings" className="text-white text-decoration-none">Settings</Link>
                    </div>
                  </div>
                </div>
              </nav>

              {/* Main Content – grows to push footer down */}
              <main className="flex-grow-1">
                <Suspense fallback={<LoadingSkeleton />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/details" element={<Details />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </Suspense>
              </main>

              {/* Footer */}
              <Footer />
            </div>
          </Router>
        </UnitsProvider>
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;