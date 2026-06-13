import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';
import { authFetch } from '../api';
import AdminGeneralTab from '../components/admin/AdminGeneralTab';
import AdminProfileTab from '../components/admin/AdminProfileTab';
import AdminGalleryTab from '../components/admin/AdminGalleryTab';

const AdminPage = () => {
  const { t } = useLanguage();
  const { loading } = useArtworks();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');

  const handleLogout = async () => {
    await authFetch('sign-out', { method: 'POST' });
    localStorage.removeItem('user_id');
    navigate('/');
  };

  if (loading) {
    return <div className="pt-32 text-center text-xs uppercase tracking-widest text-gray-400">Загрузка...</div>;
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-gray-100 pb-6 gap-6">
        <div>
          <h1 className="text-3xl font-light mb-4">{t('admin_title')}</h1>
          <div className="flex gap-8">
            {['general', 'profile', 'gallery'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm uppercase tracking-widest pb-2 transition-all ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-primary'}`}
              >
                {t(`tab_${tab}`)}
              </button>
            ))}
          </div>
        </div>
        <button onClick={handleLogout} className="text-xs uppercase tracking-widest text-gray-400 hover:text-red-500">
          Выйти
        </button>
      </div>

      {activeTab === 'general' && <AdminGeneralTab />}
      {activeTab === 'profile' && <AdminProfileTab />}
      {activeTab === 'gallery' && <AdminGalleryTab />}

    </div>
  );
};

export default AdminPage;