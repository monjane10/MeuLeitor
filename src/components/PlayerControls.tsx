import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { usePlayer } from "../hooks/usePlayer";

const PlayerControls = () => {
  const {
    isPlaying,
    togglePlay,
    nextMusic,
    prevMusic,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
  } = usePlayer();

  const repeatIcon = repeat === "none" ? "🔁" : repeat === "one" ? "🔂" : "🔁";

  return (
    <View style={styles.controls}>
      <TouchableOpacity onPress={toggleShuffle}>
        <Text style={[styles.icon, shuffle && styles.active]}>🔀</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={prevMusic}><Text style={styles.icon}>⏮</Text></TouchableOpacity>
      <TouchableOpacity onPress={togglePlay}><Text style={styles.play}>{isPlaying ? "⏸" : "▶"}</Text></TouchableOpacity>
      <TouchableOpacity onPress={nextMusic}><Text style={styles.icon}>⏭</Text></TouchableOpacity>
      <TouchableOpacity onPress={cycleRepeat}><Text style={[styles.icon, repeat !== "none" && styles.active]}>{repeatIcon}</Text></TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },
  icon: { fontSize: 24, color: "#fff" },
  play: { fontSize: 36, color: "#1DB954", marginHorizontal: 20 },
  active: { color: "#1DB954" },
});

export default PlayerControls;