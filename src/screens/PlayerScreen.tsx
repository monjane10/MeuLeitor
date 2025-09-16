import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { usePlayer } from "../hooks/usePlayer";
import PlayerControls from "../components/PlayerControls";
import MiniPlayer from "../components/MiniPlayer";
import { LinearGradient } from "expo-linear-gradient";

const PlayerScreen = () => {
  const { currentMusic, isPlaying, progress, duration } = usePlayer();
  const rotation = useRef(new Animated.Value(0)).current;
  const animRef = useRef<any>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (animRef.current) animRef.current.stop();
      return;
    }
    const anim = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      })
    );
    animRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [isPlaying]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  if (!currentMusic) return <MiniPlayer />;

  const progressPercent = duration ? (progress / duration) * 100 : 0;

  return (
    <LinearGradient colors={["#1DB954", "#191414"]} style={styles.container}>
      <Animated.Image
        source={{ uri: currentMusic.cover || "https://via.placeholder.com/300" }}
        style={[styles.cover, { transform: [{ rotate }] }]}
      />

      <Text style={styles.title}>{currentMusic.title}</Text>
      <Text style={styles.artist}>{currentMusic.artist}</Text>

      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBar, { width: `${progressPercent}%` }]} />
      </View>

      <PlayerControls />

      <MiniPlayer />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  cover: { width: 300, height: 300, borderRadius: 150, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  artist: { fontSize: 16, color: "#ccc", marginBottom: 20 },
  progressBarBackground: {
    width: "80%",
    height: 5,
    backgroundColor: "#444",
    borderRadius: 2.5,
    overflow: "hidden",
    marginBottom: 20,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#1DB954",
  },
});

export default PlayerScreen;