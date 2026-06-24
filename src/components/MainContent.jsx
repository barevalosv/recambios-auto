import React from 'react';
// IMPORTANTE: Asegúrate de haber convertido físicamente las imágenes a .webp
// Cambia esto de vuelta a .jpg
import imgDiscoFreno from '../assets/disco-freno.jpg'; 
import imgFiltroAceite from '../assets/filtro-aceite.jpg';

const MainContent = () => {
  return (
    <main className="main-content">
      <section id="destacados">
        <h2>Recambios Destacados</h2>
        <div className="product-grid">
          
          <article className="product-card">
            <img 
              src={imgDiscoFreno} 
              alt="Disco de freno ventilado de acero para eje delantero"
              width="400" 
              height="400" 
              loading="lazy" 
              decoding="async"
            />
            <h3>Kit Discos de Freno</h3>
            <p>Discos ventilados de alta durabilidad.</p>
          </article>
          
          <article className="product-card">
            <img 
              src={imgFiltroAceite} 
              alt="Filtro de aceite cilíndrico de color negro marca premium"
              width="400" 
              height="400" 
              loading="lazy" 
              decoding="async"
            />
            <h3>Filtro de Aceite Premium</h3>
            <p>Máxima retención de impurezas para tu motor.</p>
          </article>

        </div>
      </section>
    </main>
  );
};

export default MainContent;