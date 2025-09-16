import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useTheme } from "../theme/ThemeContext";
import MiniPlayer from "../components/MiniPlayer";

const SettingsScreen = () => {
  const { theme, themeName, setThemeName } = useTheme();

  const toggleTheme = () => {
    setThemeName(themeName === "dark" ? "light" : "dark");
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Configurações</Text>
      <View style={styles.row}>
        <Text style={{ color: theme.text }}>Tema Escuro</Text>
        <Switch value={themeName === "dark"} onValueChange={toggleTheme} />
      </View>
      <MiniPlayer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
});

export default SettingsScreen;