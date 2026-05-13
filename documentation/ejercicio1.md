# Ejercicio 1 – Paleta de colores

## Objetivo

Identificar todos los colores usados en la app Notion y guardarlos en un fichero TypeScript con variables reutilizables.

## Herramienta utilizada

Se ha usado la extensión **ColorZilla** para Chrome, que permite extraer el código hexadecimal de cualquier color directamente de la pantalla con un cuentagotas.

## Colores identificados

| Variable | Hex | Uso |
|---|---|---|
| `background` | `#FFFFFF` | Fondo general de la pantalla |
| `surface` | `#F5F5F5` | Fondo del buscador IA y tarjetas grises |
| `cardBlue` | `#E3F2FD` | Fondo de la tarjeta "Social Media Calendar" |
| `cardGray` | `#F5F5F5` | Fondo de tarjetas de documento |
| `iconOrange` | `#FFF3E0` | Fondo del icono de "Home" |
| `iconGreen` | `#E8F5E9` | Fondo del icono de "Task List" |
| `iconPink` | `#FCE4EC` | Fondo del icono de "Social Media Calendar" |
| `iconPurple` | `#F3E5F5` | Fondo del icono de "LAV Editorial Calendar" |
| `iconYellow` | `#FFF9C4` | Fondo del icono de "Tareas Vuelta a Casa" |
| `iconGray` | `#E0E0E0` | Fondo del icono de "Habit Tracker" |
| `iconLightGray` | `#F5F5F5` | Fondo del icono de "AGENDA" |
| `textPrimary` | `#000000` | Texto principal (nombres de páginas) |
| `textSecondary` | `#999999` | Texto secundario (títulos de sección, placeholder) |
| `textMuted` | `#CCCCCC` | Iconos de acción secundarios (`···`, `+`) |
| `border` | `#F0F0F0` | Línea divisora del bottom navigation |
| `navActive` | `#000000` | Iconos activos del bottom navigation |

## Resultado – fichero `colors.ts`

```typescript
// Paleta de colores extraída de la app Notion con la herramienta ColorZilla

const Colors = {
  // Fondos generales
  background: "#FFFFFF",
  surface: "#F5F5F5",

  // Tarjetas "Jump back in"
  cardBlue: "#E3F2FD",
  cardGray: "#F5F5F5",

  // Fondos de iconos en las listas
  iconOrange: "#FFF3E0",
  iconGreen: "#E8F5E9",
  iconPink: "#FCE4EC",
  iconPurple: "#F3E5F5",
  iconYellow: "#FFF9C4",
  iconGray: "#E0E0E0",
  iconLightGray: "#F5F5F5",

  // Texto
  textPrimary: "#000000",
  textSecondary: "#999999",
  textMuted: "#CCCCCC",

  // Bordes
  border: "#F0F0F0",

  // Bottom navigation
  navActive: "#000000",
};

export default Colors;
```
