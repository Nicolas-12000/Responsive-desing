# Netflix UI - Arquitectura Modular con Next.js

Este proyecto implementa una interfaz de usuario estilo Netflix con Next.js y TailwindCSS, siguiendo una arquitectura modular y escalable.

## Estructura del proyecto

```
src/
├── app/                  # Next.js App Router
│   ├── globals.css       # Estilos globales (incluye ocultamiento de scrollbar)
│   ├── layout.tsx        # Layout principal de la aplicación
│   └── page.tsx          # Página principal (orquestación de componentes)
│
├── components/           # Componentes reutilizables
│   ├── layout/           # Componentes de estructura/layout
│   │   ├── FriendsSidebar.tsx   # Barra lateral de amigos
│   │   ├── Header.tsx           # Cabecera con búsqueda y perfil
│   │   └── Sidebar.tsx          # Barra de navegación principal
│   │
│   ├── netflix/          # Componentes específicos de la UI Netflix
│   │   ├── ContinueWatching.tsx # Sección "Continuar viendo"
│   │   ├── Hero.tsx             # Banner principal (The Witcher)
│   │   └── PartiesSection.tsx   # Sección de parties
│   │
│   └── ui/               # Componentes de UI genéricos y reutilizables
│       └── ...           # Botones, cards, inputs, etc.
│
├── data/                 # Datos y mocks
│   └── netflix-data.ts   # Datos de example (parties, continueWatching, etc.)
│
├── hooks/                # Custom hooks
│
├── lib/                  # Utilidades, helpers y funciones auxiliares
│
├── styles/               # Estilos adicionales (más allá de globals.css)
│
└── types/                # Definiciones de TypeScript
```

## Principios de la arquitectura

1. **Componentización**: Cada elemento de la interfaz es un componente independiente y reutilizable.
2. **Separación de responsabilidades**: Los componentes se agrupan según su función y propósito.
3. **Datos separados de la UI**: Los datos están separados en archivos independientes.
4. **Layouts reutilizables**: Estructura de página separada de los componentes de contenido.

## Flujo de desarrollo

Para añadir nuevas funcionalidades:

1. Identifica si se necesita un nuevo componente o se puede reutilizar uno existente
2. Si se necesitan nuevos datos, agrégalos a los archivos correspondientes en `/data`
3. Si es un componente UI genérico, añádelo en `/components/ui`
4. Si es específico de Netflix, añádelo en `/components/netflix`
5. Si afecta la estructura general, considera modificar los componentes en `/components/layout`

## Escalabilidad

Esta arquitectura permite:

- Agregar más páginas fácilmente
- Reutilizar componentes entre diferentes partes de la aplicación
- Mantener un código ordenado y fácil de entender
- Colaborar en equipo sin conflictos

## Empezando

Para ejecutar el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.
