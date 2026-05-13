# Ejercicio 3 – Descripción de componente propio

## Objetivo

Explicar la implementación de un componente propio: sus props, los componentes core de React Native utilizados y los estilos aplicados.

## Componente elegido: `ListItem`

`ListItem` es el componente más representativo de la app. Se usa para renderizar cada fila en las secciones "Favorites" y "Private". Se ha elegido por su complejidad: combina múltiples core components, tiene props tipadas con TypeScript y contiene lógica de renderizado condicional.

---

## Código completo

```tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

type ListItemProps = {
  name: string;
  iconLib: string;
  iconName: string;
  iconBg: string;
};

const ListItem = ({ name, iconLib, iconName, iconBg }: ListItemProps) => {
  const renderIcon = () => {
    switch (iconLib) {
      case "Entypo":
        return <Entypo name={iconName as any} size={18} color="#000" />;
      case "MaterialIcons":
        return <MaterialIcons name={iconName as any} size={18} color="#000" />;
      case "Ionicons":
        return <Ionicons name={iconName as any} size={18} color="#000" />;
      case "EvilIcons":
        return <EvilIcons name={iconName as any} size={22} color="#000" />;
      case "MaterialCommunityIcons":
        return (
          <MaterialCommunityIcons name={iconName as any} size={18} color="#000" />
        );
      case "AntDesign":
        return <AntDesign name={iconName as any} size={18} color="#000" />;
      default:
        return <Entypo name="dot-single" size={18} color="gray" />;
    }
  };

  return (
    <TouchableOpacity style={styles.listItem}>
      <View style={styles.left}>
        <AntDesign name="right" size={12} color="#999" style={styles.arrow} />
        <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
          {renderIcon()}
        </View>
        <Text style={styles.text}>{name}</Text>
      </View>
      <View style={styles.right}>
        <Entypo
          name="dots-three-horizontal"
          size={16}
          color="#ccc"
          style={styles.dotsIcon}
        />
        <AntDesign name="plus" size={16} color="#ccc" />
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  arrow: {
    marginRight: 8,
  },
  iconContainer: {
    width: 22,
    height: 22,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    color: "#000",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  dotsIcon: {
    marginRight: 10,
  },
});
```

---

## Props

```tsx
type ListItemProps = {
  name: string;      // Nombre de la página (ej: "Home", "Task List")
  iconLib: string;   // Librería del icono (ej: "Entypo", "AntDesign")
  iconName: string;  // Nombre del icono dentro de la librería
  iconBg: string;    // Color hexadecimal del fondo del icono
};
```

El componente recibe 4 props tipadas en TypeScript. Al tiparlas, si se pasa un valor incorrecto el compilador lo detecta antes de ejecutar la app. Ejemplo de uso desde `App.tsx`:

```tsx
<ListItem
  name="Home"
  iconLib="Entypo"
  iconName="home"
  iconBg="#FFF3E0"
/>
```

---

## Core Components utilizados

| Componente | Uso |
|---|---|
| `<TouchableOpacity>` | Hace toda la fila presionable |
| `<View>` | Agrupa los elementos en la zona izquierda y derecha de la fila |
| `<Text>` | Muestra el nombre de la página |

---

## Lógica: `renderIcon()`

Como cada página puede tener un icono de una librería diferente, la función `renderIcon()` evalúa la prop `iconLib` con un `switch` y devuelve el componente de icono correcto:

```tsx
const renderIcon = () => {
  switch (iconLib) {
    case "Entypo":
      return <Entypo name={iconName as any} size={18} color="#000" />;
    case "MaterialIcons":
      return <MaterialIcons name={iconName as any} size={18} color="#000" />;
    // ...
    default:
      return <Entypo name="dot-single" size={18} color="gray" />;
  }
};
```

El `default` actúa como fallback visual si `iconLib` no coincide con ningún caso.

---

## Estilos

```tsx
const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",        // fila horizontal
    justifyContent: "space-between", // izquierda y derecha separados
    alignItems: "center",
    paddingVertical: 10,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,                     // ocupa todo el espacio disponible
  },
  iconContainer: {
    width: 22,
    height: 22,
    borderRadius: 4,             // esquinas redondeadas
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    // backgroundColor viene dinámicamente de la prop iconBg
  },
  text: {
    fontSize: 16,
    color: "#000",
  },
});
```

El punto más relevante es `flex: 1` en `left`: hace que el lado izquierdo (flecha + icono + nombre) ocupe todo el espacio disponible, empujando automáticamente los botones `···` y `+` al extremo derecho, independientemente de la longitud del texto.

El color de fondo del icono se aplica de forma dinámica combinando el estilo base con la prop:

```tsx
<View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
```
