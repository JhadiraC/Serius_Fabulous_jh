// src/paginas/components/RutaProtegida.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { tienePermiso } from '../../utils/utilidades';

const RutaProtegida = ({ children }) => {
  const location = useLocation();

  const usuario = JSON.parse(localStorage.getItem('usuarioActivo') || 'null');

  if (!usuario) {
    return <Navigate to="/" replace />;
  }

  if (!tienePermiso(usuario.rol, location.pathname)) {
    // Redirige al dashboard con un mensaje de acceso denegado
    return <Navigate to="/" state={{ accesoDenegado: true }} replace />;
  }

  return children;
};

export default RutaProtegida;