import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { initialArtworks, initialProfile, initialExhibitions } from '../data/mockData';
import { dataFetch, publicDataFetch } from '../api';

const ArtworksContext = createContext();

export const ArtworksProvider = ({ children }) => {
  const [artworks, setArtworks] = useState([]);
  const [profile, setProfile] = useState(initialProfile);
  const [exhibitions, setExhibitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isArtist, setIsArtist] = useState(false);

  const userId = localStorage.getItem('user_id');

  // Helper to safely parse JSON strings from DB
  const safeParse = (str, fallback) => {
    if (!str) return fallback;
    try {
      return typeof str === 'string' ? JSON.parse(str) : str;
    } catch (e) {
      return fallback;
    }
  };

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    const fetcher = userId ? dataFetch : publicDataFetch;
    const query = userId ? `?owner_id=${userId}` : '';

    try {
      // 1. Fetch Profile
      const profileRes = await fetcher(`read/artists${query}`);
      if (profileRes?.status === 'success' && profileRes.data?.length > 0) {
        const raw = profileRes.data[0];
        setProfile({
          ...raw,
          full_name: safeParse(raw.full_name, initialProfile.full_name),
          bio: safeParse(raw.bio, initialProfile.bio),
          quote: safeParse(raw.quote, initialProfile.quote),
          settings: safeParse(raw.settings, initialProfile.settings),
          socials: safeParse(raw.socials, initialProfile.socials),
          active_languages: safeParse(raw.active_languages, initialProfile.settings.supportedLanguages)
        });
        setIsArtist(true);
      } else if (userId) {
        // If logged in but no artist profile, we might need to create one or handle it
        setIsArtist(false);
      }

      // 2. Fetch Artworks
      const artworksRes = await fetcher(`read/artworks${query}`);
      if (artworksRes?.status === 'success') {
        const formatted = (artworksRes.data ?? []).map(art => ({
          ...art,
          title: safeParse(art.title, { ru: '', en: '' }),
          description: safeParse(art.description, { ru: '', en: '' }),
          images: safeParse(art.images, []),
          visible: !!art.visible,
          featured: !!art.featured,
          is_sold: !!art.is_sold
        }));
        setArtworks(formatted);
      }

      // 3. Fetch Exhibitions
      const exhibitionsRes = await fetcher(`read/exhibitions${query}`);
      if (exhibitionsRes?.status === 'success') {
        const formatted = (exhibitionsRes.data ?? []).map(exh => ({
          ...exh,
          title: safeParse(exh.title, { ru: '', en: '' }),
          location: safeParse(exh.location, { ru: '', en: '' })
        }));
        setExhibitions(formatted);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const updateArtwork = async (id, updates) => {
    if (!userId) return;
    const payload = { ...updates };
    if (payload.title) payload.title = JSON.stringify(payload.title);
    if (payload.description) payload.description = JSON.stringify(payload.description);
    if (payload.images) payload.images = JSON.stringify(payload.images);
    if ('visible' in payload) payload.visible = payload.visible ? 1 : 0;
    if ('featured' in payload) payload.featured = payload.featured ? 1 : 0;
    if ('is_sold' in payload) payload.is_sold = payload.is_sold ? 1 : 0;

    const res = await dataFetch(`update/artworks/${id}?owner_id=${userId}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    if (res?.status === 'success') {
      setArtworks(prev => prev.map(art => art.id === id ? { ...art, ...updates } : art));
    }
    return res;
  };

  const addArtwork = async (newArt) => {
    if (!userId) return;
    const payload = {
      ...newArt,
      user_id: userId,
      title: JSON.stringify(newArt.title),
      description: JSON.stringify(newArt.description),
      images: JSON.stringify(newArt.images),
      visible: newArt.visible ? 1 : 0,
      featured: newArt.featured ? 1 : 0,
      is_sold: newArt.is_sold ? 1 : 0,
      status: 'published'
    };

    const res = await dataFetch(`create/artworks?owner_id=${userId}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (res?.status === 'success') {
      setArtworks(prev => [...prev, { ...newArt, id: res.data.id }]);
    }
    return res;
  };

  const deleteArtwork = async (id) => {
    if (!userId) return;
    const res = await dataFetch(`delete/artworks/${id}?owner_id=${userId}`, { method: 'DELETE' });
    if (res?.status === 'success') {
      setArtworks(prev => prev.filter(art => art.id !== id));
    }
    return res;
  };

  const updateProfile = async (updates) => {
    if (!userId || !profile.id) return;
    const payload = { ...updates };
    if (payload.full_name) payload.full_name = JSON.stringify(payload.full_name);
    if (payload.bio) payload.bio = JSON.stringify(payload.bio);
    if (payload.quote) payload.quote = JSON.stringify(payload.quote);
    if (payload.settings) payload.settings = JSON.stringify(payload.settings);
    if (payload.socials) payload.socials = JSON.stringify(payload.socials);
    if (payload.active_languages) payload.active_languages = JSON.stringify(payload.active_languages);

    const res = await dataFetch(`update/artists/${profile.id}?owner_id=${userId}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    if (res?.status === 'success') {
      setProfile(prev => ({ ...prev, ...updates }));
    }
    return res;
  };

  const updateSettings = (updates) => {
    const newSettings = { ...profile.settings, ...updates };
    updateProfile({ settings: newSettings });
  };

  const addExhibition = async (exh) => {
    if (!userId) return;
    const payload = {
      ...exh,
      user_id: userId,
      title: JSON.stringify(exh.title),
      location: JSON.stringify(exh.location)
    };
    const res = await dataFetch(`create/exhibitions?owner_id=${userId}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (res?.status === 'success') {
      setExhibitions(prev => [...prev, { ...exh, id: res.data.id }]);
    }
    return res;
  };

  const updateExhibition = async (id, updates) => {
    if (!userId) return;
    const payload = { ...updates };
    if (payload.title) payload.title = JSON.stringify(payload.title);
    if (payload.location) payload.location = JSON.stringify(payload.location);

    const res = await dataFetch(`update/exhibitions/${id}?owner_id=${userId}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    if (res?.status === 'success') {
      setExhibitions(prev => prev.map(exh => exh.id === id ? { ...exh, ...updates } : exh));
    }
    return res;
  };

  const deleteExhibition = async (id) => {
    if (!userId) return;
    const res = await dataFetch(`delete/exhibitions/${id}?owner_id=${userId}`, { method: 'DELETE' });
    if (res?.status === 'success') {
      setExhibitions(prev => prev.filter(e => e.id !== id));
    }
    return res;
  };

  return (
    <ArtworksContext.Provider value={{
      artworks, setArtworks, updateArtwork, addArtwork, deleteArtwork,
      profile, updateProfile, updateSettings,
      exhibitions, addExhibition, updateExhibition, deleteExhibition,
      loading, isArtist, fetchAllData
    }}>
      {children}
    </ArtworksContext.Provider>
  );
};

export const useArtworks = () => useContext(ArtworksContext);