# Ejercicio 2 – Atomic Design

## Objetivo

Organizar y describir los elementos visuales de la app en componentes core de React Native y componentes propios, siguiendo el principio de Atomic Design.

## ¿Qué es Atomic Design?

Es una metodología de diseño de interfaces que organiza los elementos en niveles de complejidad:

- **Átomos**: elementos básicos e indivisibles
- **Moléculas**: agrupaciones simples de átomos
- **Organismos**: secciones completas formadas por moléculas
- **Páginas**: la pantalla completa ensamblada

---

## Átomos — Core Components de React Native

Son los bloques básicos que usa React Native directamente, sin lógica propia:

| Componente core | Uso en la app |
|---|---|
| `<Text>` | Títulos de sección ("Favorites"), nombres de páginas, placeholder del buscador |
| `<View>` | Contenedores de layout en todas las filas y secciones |
| `<TouchableOpacity>` | Hace presionables las tarjetas, filas y botones |
| `<ScrollView>` | Scroll vertical de la pantalla y scroll horizontal de tarjetas |
| `<SafeAreaView>` | Contenedor raíz que respeta el notch y la barra de estado |
| `<StyleSheet>` | Define los estilos de cada componente en React Native |

---

## Moléculas — Componentes propios simples

### `Card` (`components/card.tsx`)

Tarjeta de acceso rápido en la sección "Jump back in". Agrupa:

- `<TouchableOpacity>` — hace la tarjeta presionable
- `<View>` con `backgroundColor` dinámico — zona superior de color
- `<Ionicons>` — icono representativo de la página
- `<Text>` — título de la página

```tsx
const Card = ({ title, iconName, bgColor }: CardProps) => (
  <TouchableOpacity style={styles.card}>
    <View style={[styles.cardBackground, { backgroundColor: bgColor }]}>
      <Ionicons name={iconName as any} size={40} color="#666" />
    </View>
    <View style={styles.cardFooter}>
      <Text style={styles.cardTitle} numberOfLines={2}>{title}</Text>
    </View>
  </TouchableOpacity>
);
```

### `AISearch` (`components/AIsearch.tsx`)

Barra de búsqueda con IA. Agrupa:

- `<TouchableOpacity>` — área presionable completa
- `<Ionicons name="flash">` — icono de rayo (IA)
- `<Text>` — texto "Ask, chat, find with AI..."

```tsx
const AISearch = () => (
  <View style={styles.container}>
    <TouchableOpacity style={styles.searchButton}>
      <Ionicons name="flash" size={20} color="#999" />
      <Text style={styles.searchText}>Ask, chat, find with AI...</Text>
    </TouchableOpacity>
  </View>
);
```

---

## Organismos — Componentes propios complejos

### `ListItem` (`components/ListItem.tsx`)

Fila de elemento en "Favorites" y "Private". Es el más complejo: incluye lógica de renderizado dinámico de iconos.

Agrupa: flecha, icono con fondo de color, nombre de página, botones `···` y `+`.

### `Header` (`components/Header.tsx`)

Cabecera de la pantalla. Agrupa: avatar emoji, nombre del workspace, flecha desplegable y botón de opciones.

### `BottomNavigation` (`components/BottomNavigation.tsx`)

Barra fija inferior con 4 botones: Home, Búsqueda, Bandeja y Nuevo contenido.

---

## Página — `App.tsx`

Ensambla todos los organismos y moléculas:

```
App.tsx
├── Header
├── ScrollView (vertical)
│   ├── "Jump back in"
│   │   └── ScrollView (horizontal)
│   │       ├── Card (Social Media Calendar)
│   │       ├── Card (HomeExchange experiencia de...)
│   │       └── Card (Homeexchange por el mu...)
│   ├── "Favorites"
│   │   ├── ListItem (Home)
│   │   ├── ListItem (Task List)
│   │   ├── ListItem (Social Media Calendar)
│   │   ├── ListItem (LAV Editorial Calendar)
│   │   ├── ListItem (Tareas Vuelta a Casa)
│   │   └── ListItem (Habit Tracker)
│   ├── "Private"
│   │   └── ListItem (AGENDA)
│   └── AISearch
└── BottomNavigation
```
