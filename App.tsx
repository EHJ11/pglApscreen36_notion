import React from "react";
import { ScrollView, StyleSheet, View, Text, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "./components/Header";
import Card from "./components/card";
import ListItem from "./components/ListItem";
import AISearch from "./components/AIsearch";
import BottomNavigation from "./components/BottomNavigation";
import { recentPages, favorites, privatePages } from "./data/pagesdata";

export default function App() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView>
        <Header />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Jump back in</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {recentPages.map((page) => (
              <Card
                key={page.id}
                title={page.title}
                iconName={page.iconName}
                bgColor={page.bgColor}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Favorites</Text>
          {favorites.map((item) => (
            <ListItem
              key={item.id}
              name={item.name}
              iconLib={item.iconLib}
              iconName={item.iconName}
              iconBg={item.iconBg}
            />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Private</Text>
          </View>
          {privatePages.map((item) => (
            <ListItem
              key={item.id}
              name={item.name}
              iconLib={item.iconLib}
              iconName={item.iconName}
              iconBg={item.iconBg}
            />
          ))}
        </View>

        <AISearch />

        <View style={styles.bottomPadding} />
      </ScrollView>

      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    color: "#999",
    marginBottom: 12,
    fontWeight: "500",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  horizontalScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  bottomPadding: {
    height: 20,
  },
});
