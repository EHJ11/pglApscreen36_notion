# PGL-AppScreen-Notion

Réplica de la pantalla principal de la app **Notion** para móvil, realizada con React Native y Expo como práctica de la UD1.

## Objetivo

Imitar la pantalla de inicio de Notion utilizando Core Components de React Native, componentes propios reutilizables y la librería `@expo/vector-icons`.

## Resultado obtenido

![Resultado](assets/captura-resultado.png)

## Documentación del ejercicio

| Nº | Descripción | Documento |
|---|---|---|
| 1 | Paleta de colores | [ejercicio1.md](documentation/ejercicio1.md) |
| 2 | Atomic Design | [ejercicio2.md](documentation/ejercicio2.md) |
| 3 | Componente propio | [ejercicio3.md](documentation/ejercicio3.md) |
| 4 | Iconografía | [ejercicio4.md](documentation/ejercicio4.md) |

## Estructura del proyecto

```
├── App.tsx                        # Pantalla principal
├── colors.ts                      # Paleta de colores
├── components/
│   ├── Header.tsx                 # Cabecera con workspace
│   ├── card.tsx                   # Tarjeta de acceso rápido
│   ├── ListItem.tsx               # Fila de página favorita/privada
│   ├── AIsearch.tsx               # Barra de búsqueda IA
│   └── BottomNavigation.tsx       # Navegación inferior
├── data/
│   └── pagesdata.ts               # Datos de páginas y favoritos
└── documentation/
    ├── ejercicio1.md
    ├── ejercicio2.md
    ├── ejercicio3.md
    └── ejercicio4.md
```

## Ejecutar

```bash
npm install
npx expo start
```
