import { useEffect, useState } from 'react';

const categories = [
  { id: 'business', label: 'business', description: 'Mercados, empresas y economia.' },
  { id: 'entertainment', label: 'entertainment', description: 'Cine, television, musica y cultura.' },
  { id: 'general', label: 'general', description: 'Titulares amplios y actualidad diaria.' },
  { id: 'health', label: 'health', description: 'Salud, ciencia medica y bienestar.' },
  { id: 'science', label: 'science', description: 'Descubrimientos, espacio e investigacion.' },
  { id: 'sports', label: 'sports', description: 'Resultados, equipos y rendimiento.' },
  { id: 'technology', label: 'technology', description: 'Software, dispositivos e innovacion.' }
];

const Categories = () => {
  const [selected, setSelected] = useState(() => {
    const stored = localStorage.getItem('news-categories');
    return stored ? JSON.parse(stored) : ['technology', 'business'];
  });

  useEffect(() => {
    localStorage.setItem('news-categories', JSON.stringify(selected));
  }, [selected]);

  const toggleCategory = (category) => {
    setSelected((current) => (
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    ));
  };

  return (
    <section className="categories-page">
      <div className="section-heading">
        <p className="eyebrow">Preferencias</p>
        <h1>Elige tus intereses</h1>
        <p>Estas categorias se guardan en tu navegador y aparecen como filtros en la pagina de noticias.</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const isSelected = selected.includes(category.id);

          return (
            <button
              className={isSelected ? 'category-card selected' : 'category-card'}
              key={category.id}
              type="button"
              onClick={() => toggleCategory(category.id)}
              aria-pressed={isSelected}
            >
              <span>{isSelected ? 'Activo' : 'Agregar'}</span>
              <strong>{category.label}</strong>
              <small>{category.description}</small>
            </button>
          );
        })}
      </div>
    </section>
  )
}

export default Categories
