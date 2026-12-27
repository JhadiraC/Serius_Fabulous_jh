// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Index from './paginas/Index';
import Login from './paginas/Login';
import EditarProducto from './paginas/EditarProducto';
import Productos from './paginas/Productos';
import RegistrarProducto from './paginas/RegistrarProducto';
import Reportes from './paginas/Reportes';
import RutaProtegida from './paginas/components/RutaProtegida';

function App() {
  const [usuario] = useState(() => {
    const u = localStorage.getItem('usuarioActivo');
    return u ? JSON.parse(u) : null;
  });

  if (!usuario) {
    return <Login onLogin={() => window.location.reload()} />;
  }

  return (
    <BrowserRouter basename="/SeriusFabulous/">
      <Routes>
        <Route path="/" element={<RutaProtegida><Index /></RutaProtegida>} />
        <Route path="/productos" element={<RutaProtegida><Productos /></RutaProtegida>} />
        <Route path="/registrar-producto" element={<RutaProtegida><RegistrarProducto /></RutaProtegida>} />
        <Route path="/reportes" element={<RutaProtegida><Reportes /></RutaProtegida>} />
        <Route path="/editar" element={<RutaProtegida><EditarProducto /></RutaProtegida>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;