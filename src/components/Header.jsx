import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import { useLanguage } from '../i18n/LanguageContext';

const { FiInstagram, FiGlobe, FiMenu, FiX } = FiIcons;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleLang = () => setLang(lang === 'ru' ? 'en' : 'ru');

  const scrollToAbout = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const SocialLinks = ({ className = "" }) => (
    <div className={`flex items-center gap-5 ${className}`}>
      <button onClick={toggleLang} className="text-xs font-semibold text-secondary hover:text-primary transition-colors tracking-widest">
        {lang === 'ru' ? 'EN' : 'RU'}
      </button>
      <a href="https://www.instagram.com/sas._art_/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors flex items-center justify-center p-1">
        <SafeIcon icon={FiInstagram} className="w-[18px] h-[18px]" />
      </a>
      <a href="https://www.singulart.com/en/artist/liubou-sas-21283" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors flex items-center justify-center p-1">
        <SafeIcon icon={FiGlobe} className="w-[18px] h-[18px]" />
      </a>
    </div>
  );

  return (
    <>
      <motion.header 
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="cursor-pointer flex items-center z-50">
            <img src="https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2UvcG5n/3e7c0dcf2412cb2e9a89d84bcf9bee17.png" alt="Любовь Сас" className="h-12 md:h-16 object-contain transition-transform hover:opacity-80" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-8 text-sm font-medium tracking-wide">
              <Link to="/gallery" className="hover:text-gray-500 transition-colors">{t('gallery')}</Link>
              <a href="/#about" onClick={scrollToAbout} className="hover:text-gray-500 transition-colors cursor-pointer">{t('about')}</a>
            </nav>
            <div className="w-px h-4 bg-gray-200"></div>
            <SocialLinks />
          </div>

          <button className="md:hidden text-primary p-2 z-50" onClick={() => setMobileMenuOpen(true)}>
            <SafeIcon icon={FiMenu} className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <button className="absolute top-6 right-6 p-4 text-primary hover:text-gray-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>
              <SafeIcon icon={FiX} className="w-8 h-8" />
            </button>
            <nav className="flex flex-col items-center gap-8 text-xl font-light tracking-wide">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-gray-500 transition-colors">{t('home')}</Link>
              <Link to="/gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-gray-500 transition-colors">{t('gallery')}</Link>
              <a href="/#about" onClick={scrollToAbout} className="hover:text-gray-500 transition-colors">{t('about')}</a>
            </nav>
            <div className="mt-12 pt-8 border-t border-gray-200 w-24 flex justify-center">
              <SocialLinks className="scale-125" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;