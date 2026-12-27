# SeriusFabulous — Sistema de Gestión de Inventario

Aplicación web para la gestión y control de inventario de prendas de vestir, diseñada con una interfaz moderna en paleta **rojo, blanco y azul**. Permite administrar productos, monitorear niveles de stock, controlar accesos por roles de usuario y visualizar reportes estadísticos en tiempo real.

---

## ¿De qué trata la aplicación?

**SeriusFabulous** es un sistema de inventario orientado a tiendas de ropa que facilita las tareas diarias de administración, ventas y almacén:

- **Inicio de sesión y control de acceso por roles:** Protege las rutas según el perfil del usuario (Administrador, Vendedor o Almacenero).
- **Panel de Control (Dashboard):** Muestra indicadores clave (KPIs) como total de productos, valor total del inventario, productos con stock bajo, productos agotados y los últimos productos registrados.
- **Gestión de Productos:** Listado completo con buscador dinámico por ID, nombre, color o categoría, indicadores visuales de estado de stock (`Disponible`, `Stock Bajo`, `Agotado`) y acciones para editar o eliminar.
- **Registro y Edición de Productos:** Formularios con validaciones, selección de categoría, talla, color, precio, stock mínimo y carga de imágenes locales con compresión automática y vista previa.
- **Reportes y Estadísticas:** Resumen general del inventario, matriz de proyección de ventas por mes y categoría, inventario agrupado por categoría, Top 5 productos más caros y con mayor stock, alertas de reposición, estadísticas de precios (promedio, mediana y desviación estándar) y exportación en consola.
- **Persistencia local:** Los productos y la sesión activa se guardan automáticamente en `localStorage` del navegador.

---

## Tecnologías utilizadas

- **React 19** + **Vite 7**
- **React Router DOM 7** (enrutamiento y rutas protegidas por rol)
- **Bootstrap 5** y **Bootstrap Icons**
- **CSS personalizado** (`main.css`, `login.css`, `productos.css`)
- **JSON Server** (opcional, configurado con `db.json`)

---

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- `npm` (incluido con Node.js)
- [Git](https://git-scm.com/) (opcional, para clonar el repositorio)

---

## Cómo abrir y ejecutar el proyecto

1. **Clonar el repositorio** (o descargar y abrir la carpeta del proyecto en tu editor, por ejemplo Visual Studio Code):

   ```bash
   git clone https://github.com/JhadiraC/Serius_Fabulous_jh.git
   cd Serius_Fabulous_jh
   ```

2. **Instalar las dependencias:**

   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. **Abrir la aplicación en el navegador:**

   Ingresa a la dirección que muestra Vite en la terminal:

   ```text
   http://localhost:5173/SeriusFabulous/
   ```

### Otros comandos disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo con Vite. |
| `npm run build` | Genera la compilación optimizada para producción en la carpeta `dist/`. |
| `npm run preview` | Previsualiza localmente la compilación de producción. |
| `npm run json-server` | Inicia un servidor JSON local usando `db.json` en el puerto `3000`. |
| `npm start` | Ejecuta simultáneamente `json-server` y `vite`. |
| `npm run lint` | Ejecuta ESLint para revisar el código. |

---

## Usuarios de prueba

En la pantalla de inicio de sesión puedes hacer clic directamente sobre cualquier tarjeta de usuario o ingresar manualmente las siguientes credenciales:

| Rol | Usuario | Contraseña | Acceso a módulos |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` | `admin123` | Dashboard, Productos, Registrar, Editar y Reportes |
| **Vendedor** | `vendedor` | `vend123` | Dashboard, Productos, Registrar y Editar |
| **Almacenero** | `almacen` | `alma123` | Dashboard, Productos y Reportes |

---

## Estructura del proyecto

```text
├── index.html
├── package.json
├── vite.config.js
├── db.json
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── css/
    │   ├── login.css
    │   ├── main.css
    │   └── productos.css
    ├── data/
    │   └── data.js
    ├── paginas/
    │   ├── Index.jsx
    │   ├── Login.jsx
    │   ├── Productos.jsx
    │   ├── RegistrarProducto.jsx
    │   ├── EditarProducto.jsx
    │   ├── Reportes.jsx
    │   └── components/
    │       ├── Cabeza.jsx
    │       └── RutaProtegida.jsx
    └── utils/
        └── utilidades.js
```
