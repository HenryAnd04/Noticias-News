import { mockArticles } from '../data/mockArticles';

const API_KEY = '9e8213fb85f94dc6bb18c76bc768e163';
const API_URL = 'https://newsapi.org/v2/top-headlines';
const PAGE_SIZE = 6;

export const pageSize = PAGE_SIZE;

export async function getNews({ page = 1, category = '', signal } = {}) {
  const params = new URLSearchParams({
    country: 'us',
    page: String(page),
    pageSize: String(PAGE_SIZE),
    apiKey: API_KEY
  });

  if (category) {
    params.set('category', category);
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error('No se pudieron cargar las noticias.');
  }

  const data = await response.json();

  if (data.status === 'error') {
    throw new Error(data.message || 'La API devolvio un error.');
  }

  return {
    articles: data.articles || [],
    totalResults: data.totalResults || 0,
    source: 'api'
  };
}

export function getFallbackNews(page = 1) {
  const start = (page - 1) * PAGE_SIZE;
  const articles = mockArticles.slice(start, start + PAGE_SIZE);

  return {
    articles,
    totalResults: mockArticles.length,
    source: 'fallback'
  };
}
