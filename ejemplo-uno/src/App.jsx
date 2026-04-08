import React from "react";
import "./App.css";

// Header
function Header() {
  return (
    <header>
      <h1>Cristiano Ronaldo (CR7)</h1>
      <p>Disciplina, talento y mentalidad ganadora</p>
    </header>
  );
}

// Navbar
function Navbar() {
  return (
    <nav>
      <ul>
        <li>Inicio</li>
        <li>Trayectoria</li>
        <li>Logros</li>
        <li>Contacto</li>
      </ul>
    </nav>
  );
}

// Main
function Main() {
  return (
    <main>
      <h2>Sobre CR7</h2>
      <p>
        Cristiano Ronaldo es uno de los mejores futbolistas de la historia,
        reconocido por su disciplina, físico y capacidad goleadora.
      </p>
<section>

  <p>
    Cristiano Ronaldo dos Santos Aveiro, conocido como CR7, es un futbolista 
    profesional portugués considerado uno de los más grandes de todos los tiempos.
  </p>

  <p>
    Su carrera se ha caracterizado por una impresionante cantidad de goles, 
    títulos y récords. Ha jugado en algunos de los clubes más importantes del mundo 
    y ha sido clave en cada uno de ellos.
  </p>

  <p>
    Su éxito se debe no solo a su talento, sino también a su disciplina, 
    trabajo constante y mentalidad ganadora.
  </p>
</section>
      <section>
        <br />
        <h3>Trayectoria</h3>
        <ul>
          <li>Sporting de Lisboa</li>
          <li>Manchester United</li>
          <li>Real Madrid</li>
          <li>Juventus</li>
          <li>Al-Nassr</li>
        </ul>
      </section>

      <section>
        <h3>Logros</h3>
        <ul>
          <li>5 Balones de Oro</li>
          <li>Máximo goleador histórico</li>
          <li>Campeón de Champions League</li>
        </ul>
      </section>

      {/* Imagen */}
      <section>
        <section className="imagenes">
  <a href="https://google.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://mir-s3-cdn-cf.behance.net/projects/404/48125a233701089.Y3JvcCwxMTkyLDkzMywwLDA.jpg"
      alt="Cristiano Ronaldo"
    />
  </a>

  <a href="https://google.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://mir-s3-cdn-cf.behance.net/projects/404/48125a233701089.Y3JvcCwxMTkyLDkzMywwLDA.jpg"
      alt="Cristiano Ronaldo"
    />
  </a>
</section>
      </section>
    </main>
  );
}

// Footer
function Footer() {
  return (
    <footer>
      <p> 2026 - Página sobre CR7</p>
    </footer>
  );
}

// App
const App = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Main />
      <Footer />
    </div>
  );
};

export default App;