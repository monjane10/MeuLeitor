import React from "react";
import { TouchableOpacity, Text, Image, StyleSheet, View } from "react-native";

const MusicItem = ({ music, onPress }) => (
  <TouchableOpacity style={styles.container} onPress={onPress}>
    <Image source={{ uri: music.cover || "https://via.placeholder.com/50" }} style={styles.cover} />
    <View style={styles.textContainer}>
      <Text style={styles.title}>{music.title}</Text>
      <Text style={styles.artist}>{music.artist}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", padding: 10, borderBottomWidth: 0.5, borderBottomColor: "#444" },
  cover: { width: 50, height: 50, borderRadius: 5, marginRight: 10 },
  textContainer: { flex: 1 },
  title: { color: "#fff", fontWeight: "bold" },
  artist: { color: "#ccc", fontSize: 12 },
});

export default MusicItem;