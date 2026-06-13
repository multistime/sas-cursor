import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authFetch, dataFetch } from '../api';
import { useLanguage } from '../i18n/LanguageContext';
import { initialProfile } from '../data/mockData';

const AuthPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const res = await authFetch('sign-in/email', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });
        if (res?.status === 'success') {
          localStorage.setItem('user_id', res.data.user.id);
          navigate('/admin');
        } else {
          setError(res?.error || 'Login failed');
        }
      } else {
        const res = await authFetch('sign-up/email', {
          method: 'POST',
          body: JSON.stringify({ email, password, name })
        });
        if (res?.status === 'success') {
          const userId = res.data.user.id;
          localStorage.setItem('user_id', userId);
          
          // Create initial artist profile for the new user
          await dataFetch(`create/artists?owner_id=${userId}`, {
            method: 'POST',
            body: JSON.stringify({
              user_id: userId,
              full_name: JSON.stringify({ ru: name, en: name }),
              bio: JSON.stringify(initialProfile.bio),
              quote: JSON.stringify(initialProfile.quote),
              settings: JSON.stringify(initialProfile.settings),
              socials: JSON.stringify(initialProfile.socials),
              preferred_unit: 'cm',
              default_language: 'ru',
              active_languages: JSON.stringify(['ru', 'en']),
              role: 'artist',
              slug: name.toLowerCase().replace(/\s+/g, '-')
            })
          });

          navigate('/admin');
        } else {
          setError(res?.error || 'Sign up failed');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20 px-6">
      <div className="bg-white p-8 border border-gray-100 w-full max-w-sm shadow-sm">
        <h2 className="text-xl font-light text-center mb-6">
          {isLogin ? t('admin_login') : 'Регистрация художника'}
        </h2>
        
        {error && <p className="text-red-500 text-xs mb-4 text-center">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="Имя Фамилия"
              required
              className="w-full px-4 py-3 border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gray-400"
            />
          )}
          <input 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder="Email"
            required
            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gray-400"
          />
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            placeholder={t('password')}
            required
            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-gray-400"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white py-3 text-sm tracking-widest uppercase hover:bg-black transition-colors disabled:opacity-50"
          >
            {loading ? '...' : (isLogin ? t('enter') : 'Зарегистрироваться')}
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-xs text-gray-400 hover:text-primary uppercase tracking-widest"
          >
            {isLogin ? 'Нет аккаунта? Регистрация' : 'Уже есть аккаунт? Войти'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;