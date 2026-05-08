# Sistema de Gestión de Vuelos Aéreos

Un sistema Full Stack completo para la administración de vuelos y reservas aéreas.

## Tecnologías Utilizadas

### Backend
- Node.js & Express
- Sequelize ORM (MySQL)
- JWT & Bcrypt (Autenticación)
- Cookie-parser & Cors

### Frontend
- React.js (Vite)
- Tailwind CSS (Diseño Moderno)
- Axios & React Router DOM
- SweetAlert2 (Notificaciones)

## Requisitos Previos
- Node.js instalado
- MySQL instalado y corriendo
- Base de datos llamada `vuelosaereos` creada (o configurada en `.env`)

## Instalación y Ejecución

### 1. Clonar o descargar el proyecto

### 2. Configurar el Backend
```bash
cd backend
npm install
```
- Copia el archivo `.env.example` a `.env` y ajusta tus credenciales de MySQL.
- Ejecuta las migraciones y seeders:
```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```
- Inicia el servidor:
```bash
npm run dev
```

### 3. Configurar el Frontend
```bash
cd frontend
npm install
npm run dev
```

## Credenciales de Prueba
- **Admin**: Puedes registrar uno o cambiar el rol en la base de datos.
- **Cliente**: Regístrate desde la interfaz.

## Características
- Autenticación segura con JWT y Cookies.
- Dashboard de administrador para gestionar vuelos y aeropuertos.
- Buscador de vuelos para clientes.
- Sistema de reservas con actualización automática de asientos.
- Diseño responsive y profesional.
