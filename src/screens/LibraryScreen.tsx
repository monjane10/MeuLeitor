import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useMusicLibrary } from "../hooks/useMusicLibrary";
import { usePlayer } from "../hooks/usePlayer";
import MusicItem from "../components/MusicItem";
import MiniPlayer from "../components/MiniPlayer";
import { useTheme } from "../theme/ThemeContext";

const LibraryScreen = () => {
  const musicList = useMusicLibrary();
  const { playMusic } = usePlayer();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={musicList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MusicItem music={item} onPress={() => playMusic(item, musicList)} />
        )}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
      <MiniPlayer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default LibraryScreen;