import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { usePlayer } from "../hooks/usePlayer";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const MiniPlayer = () => {
  const { currentMusic, isPlaying, togglePlay } = usePlayer();
  const navigation = useNavigation();
  if (!currentMusic) return null;

  return (
    <LinearGradient colors={["#191414", "#222"]} style={styles.container}>
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate("Player" as never)} activeOpacity={0.9}>
        <Image source={{ uri: currentMusic.cover || "https://via.placeholder.com/50" }} style={styles.coverMini} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{currentMusic.title}</Text>
          <Text style={styles.artist}>{currentMusic.artist}</Text>
        </View>
        <TouchableOpacity onPress={togglePlay}><Text style={styles.playButton}>{isPlaying ? "⏸" : "▶"}</Text></TouchableOpacity>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#444",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  row: { flexDirection: "row", alignItems: "center" },
  coverMini: { width: 40, height: 40, borderRadius: 5, marginRight: 10 },
  textContainer: { flex: 1 },
  title: { color: "#fff", fontWeight: "bold" },
  artist: { color: "#ccc", fontSize: 12 },
  playButton: { fontSize: 24 },
});

export default MiniPlayer;