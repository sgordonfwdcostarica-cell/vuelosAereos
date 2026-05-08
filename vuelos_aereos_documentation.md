# Documentación del Proyecto: Sistema de Gestión de Vuelos (Frontend2)

Este documento detalla la arquitectura, modelos y flujos implementados en el Frontend2 del sistema de gestión de vuelos.

## Arquitectura del Proyecto

El frontend ha sido desarrollado utilizando **React** con el bundler **Vite**, siguiendo una arquitectura modular y escalable:

- **src/context**: Manejo de estado global (Autenticación).
- **src/services**: Capa de servicios para comunicación con la API (Axios).
- **src/components**: Componentes reutilizables divididos en `common` y `layout`.
- **src/pages**: Pantallas principales categorizadas por rol (Auth, Client, Admin).
- **src/hooks**: Lógica personalizada reutilizable.

## Modelos Implementados (Entidades)

Basado en la integración con Backend2, se manejan las siguientes entidades principales:

1. **Usuario**: Contiene información de perfil y rol (`admin` o `cliente`).
2. **Vuelo**: Representa una ruta aérea con origen, destino, precio, fecha y asientos disponibles.
3. **Aeropuerto**: Información de ubicación y código IATA de las terminales.
4. **Reserva**: Vinculación entre un usuario y un vuelo, con detalles de asiento y precio final.

## Relaciones entre Entidades

- Un **Vuelo** tiene un **Aeropuerto** de origen y un **Aeropuerto** de destino.
- Un **Usuario** puede tener múltiples **Reservas**.
- Una **Reserva** pertenece a un **Usuario** y a un **Vuelo**.
- Un **Vuelo** puede tener múltiples **Reservas** (hasta agotar `asientos_disponibles`).

## Flujo de Autenticación

El sistema utiliza **JWT (JSON Web Tokens)** para la seguridad:

1. **Ingreso**: El usuario envía credenciales a `/api/auth/login`.
2. **Token**: El servidor responde con un token JWT y los datos del usuario.
3. **Persistencia**: El token se guarda en `localStorage` y se adjunta automáticamente a cada petición mediante un interceptor de Axios.
4. **Protección**: Las rutas privadas están envueltas en un componente `ProtectedRoute` que verifica la existencia del usuario y, opcionalmente, su rol administrativo.

## Flujo de Reservas

1. **Búsqueda**: El cliente filtra los vuelos disponibles en la lista principal.
2. **Detalle**: El cliente selecciona un vuelo para ver la información extendida y el desglose de precio.
3. **Confirmación**: Se utiliza SweetAlert2 para una confirmación segura.
4. **Registro**: Se envía una petición POST a `/api/reservas/crear`.
5. **Historial**: El usuario es redirigido a "Mis Reservas" para ver el estado de su viaje.

## Estética y Diseño

Se aplicó un diseño **Premium Moderno** con:
- Paleta de colores HSL (Azul profesional, Gris oscuro/claro).
- **Glassmorphism**: Efectos de desdibujado y transparencia en tarjetas y navegación.
- **Micro-animaciones**: Transiciones suaves al cargar páginas y hover en elementos interactivos.
- **Responsividad**: Adaptación total a dispositivos móviles y escritorio.
