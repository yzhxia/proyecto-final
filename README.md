# Proyecto Final – Sistema de Gestión de Inventario

App web desarrollada como proyecto final. Permite administrar productos mediante con interfaz web conectada a un servidor backend y una base de datos MongoDB.

## Descripción

El proyecto consiste en un sistema de gestión de inventario donde los usuarios pueden consultar productos, buscar información y realizar operaciones de acuerdo con sus permisos.

También integra una API externa para consultar productos de prueba y mostrar sus datos dentro de la aplicación.

## Tecnologías utilizadas

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Otras herramientas**
- Git y GitHub
- MongoDB Compass
- DummyJSON API
- Supertest y Node.js Test Runner

## Funcionalidades principales

- Registro e inicio de sesión de usuarios.
- Autenticación mediante tokens JWT.
- Contraseñas protegidas mediante bcrypt.
- Control de permisos según el rol del usuario.
- Consulta de productos almacenados en MongoDB.
- Creación, edición y eliminación de productos para administradores.
- Búsqueda y filtrado de productos por nombre o descripción.
- Consulta de productos mediante una API externa.
- Persistencia de sesión al actualizar la página.
- Interfaz adaptable a diferentes tamaños de pantalla.

## Estructura del proyecto

```text
proyecto-final/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── public/
├── .gitignore
└── README.md
```

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/yzhxia/proyecto-final.git
cd proyecto-final
```

### 2. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de la carpeta `backend` con las siguientes variables:

```env
PORT=3000
MONGODB_URI=tu_uri_de_mongodb
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES_IN=2h
```

Iniciar el servidor:

```bash
npm start
```

El backend estará disponible en `http://localhost:3000`.

### 3. Configurar el frontend

Abrir otra terminal y ejecutar:

```bash
cd frontend
npm install
npm run dev
```

Vite mostrará la dirección local donde se puede abrir la aplicación, normalmente `http://localhost:5173`.

## Pruebas

El backend cuenta con pruebas automatizadas para verificar diferentes comportamientos de la aplicación, incluyendo autenticación, permisos, validaciones y respuestas del servidor.

Para ejecutarlas:

```bash
cd backend
npm test
```

## API externa

Se usa [DummyJSON](https://dummyjson.com/) para consultar información de productos externos. Los resultados se muestran en la aplicación sin almacenarse en la base de datos propia.

## Autora

Desarrollado como parte del proyecto final de la carrera de Ingeniería en Desarrollo de Software.

**Repositorio:** https://github.com/yzhxia/proyecto-final
