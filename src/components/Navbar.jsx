import React from 'react';

const Navbar = () => {
  return (
    <nav className="horizontal-nav">
      <ul>
        {/* Cambiamos el '#' por rutas simuladas para que los motores de búsqueda las den por válidas */}
        <li><a href="/motor-y-escape">Motor y Escape</a></li>
        <li><a href="/frenos-y-suspension">Frenos y Suspensión</a></li>
        <li><a href="/filtros-y-aceites">Filtros y Aceites</a></li>
        <li><a href="/carroceria">Carrocería</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;