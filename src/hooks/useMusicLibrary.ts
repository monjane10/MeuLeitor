import { useEffect, useState } from "react";
import { PermissionsAndroid, Platform } from "react-native";

export const useMusicLibrary = () => {
  const [musicList, setMusicList] = useState<any[]>([]);

  useEffect(() => {
    const requestPermission = async () => {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) return;
      }
      loadMusic();
    };

    const loadMusic = async () => {
      try {
        let MusicFiles: any = null;
        try {
          // import dinamicamente para evitar erro em ambiente sem a lib nativa
          // (ex: Expo Managed)
          // Se você usar react-native-get-music-files, siga o setup nativo.
          // Caso contrário, haverá fallback para lista vazia.
          // @ts-ignore
          MusicFiles = require("react-native-get-music-files");
        } catch (e) {
          MusicFiles = null;
        }

        if (MusicFiles && MusicFiles.getAll) {
          const songs = await MusicFiles.getAll({
            blured: false,
            artist: true,
            duration: true,
            cover: true,
            genre: true,
            title: true,
            minimumSongDuration: 10000,
          });
          setMusicList(songs);
        } else {
          // fallback: nenhuma música encontrada / ambiente expo managed sem lib nativa
          setMusicList([]);
        }
      } catch (err) {
        console.log("Erro ao carregar músicas:", err);
      }
    };

    requestPermission();
  }, []);

  return musicList;
};