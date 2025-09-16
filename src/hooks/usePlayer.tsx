import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import {
  Audio,
  AVPlaybackStatus,
  AVPlaybackStatusSuccess,
} from "expo-av";

type RepeatMode = "none" | "one" | "all";

type Music = {
  id?: string | number;
  uri?: string;
  title?: string;
  artist?: string;
  cover?: string;
  [key: string]: any;
};

type PlayerContextType = {
  playlist: Music[];
  currentMusic: Music | null;
  isPlaying: boolean;
  playMusic: (music: Music, list?: Music[]) => Promise<void>;
  togglePlay: () => Promise<void>;
  progress: number;
  duration: number;
  setProgress: (n: number) => void;
  nextMusic: () => void;
  prevMusic: () => void;
  shuffle: boolean;
  toggleShuffle: () => void;
  repeat: RepeatMode;
  cycleRepeat: () => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [playlist, setPlaylist] = useState<Music[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentMusic, setCurrentMusic] = useState<Music | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [shuffle, setShuffle] = useState<boolean>(false);
  const [repeat, setRepeat] = useState<RepeatMode>("none");

  const soundRef = useRef<Audio.Sound | null>(null);
  const savedPosition = useRef<number>(0); // <--- para guardar a posição ao pausar

  async function handleNext() {
    if (!playlist.length) return;
    let nextIndex = shuffle
      ? Math.floor(Math.random() * playlist.length)
      : currentIndex + 1;

    if (nextIndex >= playlist.length) {
      if (repeat === "all") nextIndex = 0;
      else return;
    }
    await playMusic(playlist[nextIndex], playlist);
  }

  async function handlePrev() {
    if (!playlist.length) return;
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = 0;
    await playMusic(playlist[prevIndex], playlist);
  }

  useEffect(() => {
    if (!soundRef.current) soundRef.current = new Audio.Sound();

    const listener = (status: AVPlaybackStatus) => {
      if (!status.isLoaded) return;
      const loaded = status as AVPlaybackStatusSuccess;

      setProgress((loaded.positionMillis ?? 0) / 1000);

      if (loaded.didJustFinish) {
        if (repeat === "one" && currentMusic) {
          playMusic(currentMusic, playlist);
        } else {
          handleNext();
        }
      }
    };

    soundRef.current.setOnPlaybackStatusUpdate(listener);

    return () => {
      (async () => {
        if (soundRef.current) {
          try {
            soundRef.current.setOnPlaybackStatusUpdate(null);
          } catch {}
          try {
            await soundRef.current.unloadAsync();
          } catch {}
          soundRef.current = null;
        }
      })();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlist, currentIndex, shuffle, repeat, currentMusic]);

  const playMusic = async (music: Music, list: Music[] = []) => {
    if (!music?.uri) return;

    try {
      if (!soundRef.current) soundRef.current = new Audio.Sound();
      try {
        await soundRef.current.unloadAsync();
      } catch {}

      await soundRef.current.loadAsync(
        { uri: music.uri },
        { shouldPlay: true, positionMillis: savedPosition.current || 0 },
        true
      );

      setIsPlaying(true);
      setPlaylist(list);
      const index = list.findIndex((m) => m.id === music.id);
      setCurrentIndex(index >= 0 ? index : 0);
      setCurrentMusic(music);

      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        const loaded = status as AVPlaybackStatusSuccess;
        setDuration((loaded.durationMillis ?? 0) / 1000);
      }

      savedPosition.current = 0; // reset após iniciar
    } catch (err) {
      console.log("Erro ao tocar música:", err);
    }
  };

  const togglePlay = async () => {
    if (!currentMusic || !soundRef.current) return;

    try {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        const loaded = status as AVPlaybackStatusSuccess;
        if (loaded.isPlaying) {
          // salva posição atual ao pausar
          savedPosition.current = loaded.positionMillis ?? 0;
          await soundRef.current.pauseAsync();
          setIsPlaying(false);
        } else {
          // volta a tocar da posição salva
          await soundRef.current.playFromPositionAsync(savedPosition.current);
          setIsPlaying(true);
        }
      }
    } catch (err) {
      console.log("togglePlay error:", err);
    }
  };

  const toggleShuffle = () => setShuffle((s) => !s);

  const cycleRepeat = () => {
    if (repeat === "none") setRepeat("one");
    else if (repeat === "one") setRepeat("all");
    else setRepeat("none");
  };

  const value: PlayerContextType = {
    playlist,
    currentMusic,
    isPlaying,
    playMusic,
    togglePlay,
    progress,
    duration,
    setProgress,
    nextMusic: handleNext,
    prevMusic: handlePrev,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = (): PlayerContextType => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
};
