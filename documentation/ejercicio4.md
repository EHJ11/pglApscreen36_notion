# Ejercicio 4 – Iconografía

## Objetivo

Indicar los iconos utilizados en el proyecto en una tabla con su nombre, librería e imagen, y explicar cómo se ha implementado al menos uno.

## Librería utilizada

Todos los iconos provienen de **`@expo/vector-icons`**, un paquete incluido por defecto en Expo que agrupa varias familias de iconos bajo una misma API.

## Tabla de iconos

| Nombre | Librería | Icono | Componente | Uso |
|---|---|:---:|---|---|
| face-laugh | FontAwesome6 | 😊 | `<FontAwesome6>` | Avatar del workspace en el Header |
| down | AntDesign | ∨ | `<AntDesign>` | Flecha desplegable del workspace |
| dots-three-horizontal | Entypo | ··· | `<Entypo>` | Menú de opciones en Header y ListItem |
| calendar | Ionicons | 📅 | `<Ionicons>` | Tarjeta "Social Media Calendar" |
| document-text | Ionicons | 📄 | `<Ionicons>` | Tarjetas de tipo documento |
| right | AntDesign | › | `<AntDesign>` | Flecha expandible en ListItem |
| home | Entypo | 🏠 | `<Entypo>` | Favorito "Home" y Bottom Nav |
| checksquare | AntDesign | ✅ | `<AntDesign>` | Favorito "Task List" |
| edit-note | MaterialIcons | 📝 | `<MaterialIcons>` | Favorito "LAV Editorial Calendar" |
| account | MaterialCommunityIcons | 👤 | `<MaterialCommunityIcons>` | Favorito "Tareas Vuelta a Casa" |
| check-box | MaterialIcons | ☑ | `<MaterialIcons>` | Favorito "Habit Tracker" |
| table-chart | MaterialIcons | ⊞ | `<MaterialIcons>` | Página privada "AGENDA" |
| plus | AntDesign | + | `<AntDesign>` | Botón añadir en ListItem y Bottom Nav |
| magnifying-glass | Entypo | 🔍 | `<Entypo>` | Bottom Nav – Buscar |
| inbox | AntDesign | 📥 | `<AntDesign>` | Bottom Nav – Bandeja |
| pencil-square-o | FontAwesome | ✏️ | `<FontAwesome>` | Bottom Nav – Nuevo contenido |
| flash | Ionicons | ⚡ | `<Ionicons>` | Barra de búsqueda IA |

---

## Implementación de `@expo/vector-icons`

Se detalla la implementación del icono `home` de la librería **Entypo**, usado en el componente `BottomNavigation`.

### 1. Instalación

El paquete ya viene incluido en proyectos Expo. Para instalarlo manualmente:

```bash
npx expo install @expo/vector-icons
```

### 2. Importación

Se importa únicamente la familia de iconos que se necesita, lo que reduce el tamaño del bundle:

```tsx
import Entypo from "@expo/vector-icons/Entypo";
```

### 3. Uso en el JSX

```tsx
<TouchableOpacity>
  <Entypo name="home" size={24} color="black" />
</TouchableOpacity>
```

Las props del componente de icono son:

| Prop | Tipo | Descripción |
|---|---|---|
| `name` | `string` | Nombre del icono dentro de la familia |
| `size` | `number` | Tamaño en píxeles |
| `color` | `string` | Color del icono (hex o nombre CSS) |
| `style` | `StyleProp` | Estilos adicionales de React Native (opcional) |

### 4. Código completo de `BottomNavigation.tsx`

```tsx
import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const BottomNavigation = () => (
  <View style={styles.bottomNav}>
    <TouchableOpacity>
      <Entypo name="home" size={24} color="black" />
    </TouchableOpacity>
    <TouchableOpacity>
      <Entypo name="magnifying-glass" size={24} color="black" />
    </TouchableOpacity>
    <TouchableOpacity>
      <AntDesign name="inbox" size={24} color="black" />
    </TouchableOpacity>
    <TouchableOpacity>
      <FontAwesome name="pencil-square-o" size={24} color="black" />
    </TouchableOpacity>
  </View>
);

export default BottomNavigation;

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
});
```
