import heroImage from '../assets/hero.png';

const Home = () => {
  return (
    <section className="home-page">
      <div className="hero-copy">
        <p className="eyebrow">News App</p>
        <h1>Noticias claras para revisar lo importante sin ruido.</h1>
        <p>
          Explora titulares recientes, revisa las fuentes originales y guarda
          tus categorias favoritas para enfocar la experiencia en los temas que
          mas te interesan.
        </p>
      </div>

      <div className="hero-panel" aria-hidden="true">
        <img src={heroImage} alt="" />
      </div>

      <div className="intro-grid">
        <article>
          <span>01</span>
          <h2>Titulares al dia</h2>
          <p>La pagina de noticias consulta la API y muestra los articulos con paginacion.</p>
        </article>

        <article>
          <span>02</span>
          <h2>Preferencias</h2>
          <p>Selecciona categorias para personalizar el contenido que quieres seguir.</p>
        </article>

        <article>
          <span>03</span>
          <h2>Lectura simple</h2>
          <p>Un diseno minimalista deja que el contenido tenga el protagonismo.</p>
        </article>
      </div>
    </section>
  )
}

export default Home
