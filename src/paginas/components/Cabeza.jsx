// src/paginas/components/Cabeza.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/logo-saga.png';
import { tienePermiso } from '../../utils/utilidades';

const LINKS_NAV = [
  { ruta: '/',                    etiqueta: 'Dashboard' },
  { ruta: '/productos',           etiqueta: 'Productos' },
  { ruta: '/registrar-producto',  etiqueta: 'Registrar Producto' },
  { ruta: '/reportes',            etiqueta: 'Reportes' },
];

const Cabeza = () => {
  const location = useLocation();
  const [usuario] = useState(() => {
    const u = localStorage.getItem('usuarioActivo');
    return u ? JSON.parse(u) : { nombre: 'Invitado', rol: 'N/A' };
  });

  const cerrarSesion = () => {
    if (window.confirm('¿Está seguro que desea cerrar sesión?')) {
      localStorage.removeItem('usuarioActivo');
      window.location.reload();
    }
  };

  // Filtrar solo los links que el rol puede ver
  const linksFiltrados = LINKS_NAV.filter(link =>
    tienePermiso(usuario.rol, link.ruta)
  );

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="empresa-header">
            <img src={logo} alt="Saga Falabella" className="logo-empresa" />
            <div className="empresa-texto">
              <h1>SAGA FALABELLA</h1>
              <p>Sistema de Gestión de Inventario</p>
            </div>
          </div>
          <div className="header-info">
            <div className="header-info-usuario">
              <span className="nombre-usuario">Usuario: <span>{usuario.nombre}</span></span>
              <span className="rol-usuario">Rol: <span>{usuario.rol}</span></span>
            </div>
            <button onClick={cerrarSesion} className="btn">Cerrar Sesión</button>
          </div>
        </div>
      </header>

      <nav className="nav">
        <ul>
          {linksFiltrados.map(link => (
            <li key={link.ruta}>
              <Link
                to={link.ruta}
                className={location.pathname === link.ruta ? 'activo' : ''}
              >
                {link.etiqueta}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Cabeza;