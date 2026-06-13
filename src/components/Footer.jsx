import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';

const Footer = () => {
  const { t } = useLanguage();
  const { profile } = useArtworks();

  return (
    <footer id="footer" className="px-6 md:px-12 py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <img 
            src="https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2UvcG5n/3e7c0dcf2412cb2e9a89d84bcf9bee17.png" 
            alt="Logo" 
            className="h-14 md:h-16 object-contain mb-4" 
          />
          <p className="text-sm text-secondary">{t('modern_art')}</p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex gap-6 mt-2 text-sm text-secondary">
            <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a>
            <a href={profile.socials.singulart} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Singulart</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} {profile.full_name.en}. {t('rights')}
      </div>
    </footer>
  );
};

export default Footer;