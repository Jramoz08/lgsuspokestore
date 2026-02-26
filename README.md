# 🛒 Lgsus PokéStore --- Prueba Técnica

Aplicación Fullstack desarrollada como prueba técnica.

## Stack Tecnológico

-   Backend: NestJS + TypeScript
-   Frontend: React + TypeScript + Vite
-   Estado global: Zustand
-   UI: Bootstrap
-   Testing: Jest (Backend) + Vitest (Frontend)
-   API Externa: PokeAPI

------------------------------------------------------------------------

# 🚀 Instalación

## Requisitos

-   Node.js 18+
-   npm

## Backend

``` bash
cd backend
npm install
```

## Frontend

``` bash
cd frontend
npm install
```

------------------------------------------------------------------------

# ▶️ Ejecución

## Backend

``` bash
cd backend
npm run start:dev
```

Servidor disponible en: http://localhost:3000

## Frontend

``` bash
cd frontend
npm run dev
```

Aplicación disponible en: http://localhost:5173

------------------------------------------------------------------------

# 🏗 Arquitectura

## Backend (NestJS)

Estructura modular:

src/
 ├── auth/        → Registro, Login, JWT
 ├── pokemon/     → Integración con PokeAPI
 ├── cart/        → Carrito por usuario
 └── main.ts
 
Principios aplicados:

-   Arquitectura modular
-   Separación de responsabilidades
-   Transformación de datos externos
-   Uso de DTOs y tipado fuerte
-   Testing unitario y e2e

El backend actúa como capa intermedia entre el frontend y PokeAPI.

------------------------------------------------------------------------

## Frontend (React)

Estructura:

src/
 ├── api/           → Comunicación con backend (Axios)
 ├── components/    → Componentes reutilizables
 ├── pages/         → Store, Login, Cart
 ├── store/         → Estado global (Zustand)
 ├── routes/        → Protección de rutas
 └── styles/

Características principales:

-   Slider horizontal arrastrable
-   Filtros dinámicos (nombre, categoría, precio)
-   Offcanvas para filtros
-   Animación en tarjeta de detalle
-   Manejo de estado global con Zustand
-   Protección de rutas privadas
-   Interceptor para manejo de errores 401
-   Persistencia de sesión con localStorage

------------------------------------------------------------------------

# 🌐 Integración con PokeAPI

Fuente oficial: https://pokeapi.co/api/v2/pokemon

Flujo:

1.  El backend consulta PokeAPI para obtener listado y detalle.
2.  Se transforman los datos a modelo interno:
    -   id
    -   name
    -   price (regla determinística)
    -   category (basada en tipos)
    -   image
    -   imageAnimated (GIF generación V con fallback)
3.  El frontend consume exclusivamente el backend.

------------------------------------------------------------------------

# 🧪 Testing

## Backend --- Unit Tests

Se validan:

-   priceFromId(id)
-   categoryFromTypes(types)

Ejecutar:

``` bash
cd backend
npm run test
```

## Backend --- E2E Tests

Se validan endpoints:

-   GET /pokemon
-   GET /pokemon/1 (incluye imageAnimated)

Ejecutar:

``` bash
cd backend
npm run test:e2e
```

## Frontend --- Component Test

Se prueba AppNavbar:

Ejecutar:

``` bash
cd frontend
npm run test

```