import axios from 'axios';

const API_BASE_URL = 'http://10.0.2.2:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const animeAPI = {
  getAllAnime: async (page = 1, limit = 20) => {
    try {
      const response = await api.get('/anime', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching all anime:', error);
      throw error;
    }
  },

  getAnimeBySlug: async (slug: string) => {
    try {
      const response = await api.get(`/anime/${slug}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching anime by slug:', error);
      throw error;
    }
  },

  searchAnime: async (query: string, page = 1, limit = 20) => {
    try {
      const response = await api.get('/search', {
        params: { q: query, page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching anime:', error);
      throw error;
    }
  },

  getEpisode: async (animeSlug: string, episodeSlug: string) => {
    try {
      const response = await api.get(`/anime/${animeSlug}/episode/${episodeSlug}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching episode:', error);
      throw error;
    }
  },

  getPopularAnime: async (page = 1, limit = 10) => {
    try {
      const response = await api.get('/popular', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching popular anime:', error);
      throw error;
    }
  },

  getLatestAnime: async (page = 1, limit = 20) => {
    try {
      const response = await api.get('/latest', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching latest anime:', error);
      throw error;
    }
  },

  getGenres: async () => {
    try {
      const response = await api.get('/genres');
      return response.data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      throw error;
    }
  },

  getAnimeByGenre: async (genre: string, page = 1, limit = 20) => {
    try {
      const response = await api.get(`/genre/${genre}`, {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching anime by genre:', error);
      throw error;
    }
  },
};

export default api;
