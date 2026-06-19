import { useEffect, useMemo, useState } from 'react';
import { getFallbackNews, getNews, pageSize } from '../services/newsService';

const formatDate = (date) => {
  if (!date) return 'Fecha no disponible';

  return new Intl.DateTimeFormat('es', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date));
};

const News = () => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [status, setStatus] = useState('loading');
  const [notice, setNotice] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const savedCategories = useMemo(() => {
    const stored = localStorage.getItem('news-categories');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const totalPages = Math.max(1, Math.ceil(totalResults / pageSize));

  useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      setStatus('loading');
      setNotice('');

      try {
        const data = await getNews({ page, category: selectedCategory, signal: controller.signal });
        setArticles(data.articles);
        setTotalResults(data.totalResults);
        setStatus('ready');
      } catch (error) {
        if (controller.signal.aborted) return;

        const fallback = getFallbackNews(page);
        setArticles(fallback.articles);
        setTotalResults(fallback.totalResults);
        setNotice(error.message);
        setStatus('fallback');
      }
    }

    loadNews();

    return () => controller.abort();
  }, [page, selectedCategory]);

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
    setPage(1);
  };

  return (
    <section className="news-page">
      <div className="section-heading">
        <p className="eyebrow">News feed</p>
        <h1>Ultimas noticias</h1>
        <p>Contenido devuelto por la API, organizado en paginas de {pageSize} articulos.</p>
      </div>

      <div className="news-toolbar">
        <label>
          Categoria
          <select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="">General</option>
            {savedCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <span>{totalResults} resultados</span>
      </div>

      {notice && (
        <p className="notice">
          {notice} Se muestran datos locales de respaldo para que la app siga funcionando.
        </p>
      )}

      {status === 'loading' ? (
        <div className="loading-grid">
          <span />
          <span />
          <span />
        </div>
      ) : (
        <div className="news-grid">
          {articles.map((article, index) => (
            <article className="news-card" key={`${article.title}-${index}`}>
              <div className="image-frame">
                {article.urlToImage ? (
                  <img src={article.urlToImage} alt="" />
                ) : (
                  <span>{article.source?.name || 'News'}</span>
                )}
              </div>

              <div className="news-card-body">
                <div className="meta-row">
                  <span>{article.source?.name || 'Fuente desconocida'}</span>
                  <span>{formatDate(article.publishedAt)}</span>
                </div>

                <h2>{article.title}</h2>
                <p>{article.description || article.content || 'Sin descripcion disponible.'}</p>

                {article.url && (
                  <a href={article.url} target="_blank" rel="noreferrer">
                    Leer fuente
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="pagination">
        <button type="button" onClick={() => setPage((value) => value - 1)} disabled={page === 1}>
          Anterior
        </button>
        <span>Pagina {page} de {totalPages}</span>
        <button type="button" onClick={() => setPage((value) => value + 1)} disabled={page >= totalPages}>
          Siguiente
        </button>
      </div>
    </section>
  )
}

export default News
