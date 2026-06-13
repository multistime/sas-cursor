import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './i18n/LanguageContext';
import { ArtworksProvider } from './context/ArtworksContext';
import { authFetch } from './api';
import Header from './components/Header';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ScrollToTop from './common/ScrollToTop';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';

function App() {
  const [loading, setLoading] = useState(true);
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const res = await authFetch('get-session');
      if (res?.status === 'success' && res.data?.user) {
        localStorage.setItem('user_id', res.data.user.id);
      } else {
        localStorage.removeItem('user_id');
      }
      setSessionChecked(true);
      // Wait a bit more for the loader animation
      setTimeout(() => setLoading(false), 800);
    };

    checkSession();
  }, []);

  if (!sessionChecked) return <Loader />;

  return (
    <LanguageProvider>
      <ArtworksProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-white relative flex flex-col">
            <AnimatePresence>
              {loading && <Loader />}
            </AnimatePresence>
            
            <Header />
            
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route 
                  path="/admin" 
                  element={
                    localStorage.getItem('user_id') ? <AdminPage /> : <Navigate to="/auth" />
                  } 
                />
              </Routes>
            </main>
            
            <Footer />
          </div>
        </Router>
      </ArtworksProvider>
    </LanguageProvider>
  );
}

export default App;