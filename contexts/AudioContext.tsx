import { createContext, useContext, useRef, useState, useCallback, ReactNode } from "react";

interface AudioContextType {
  musicPlaying: boolean;
  toggleMusic: () => void;
}

const AudioCtx = createContext<AudioContextType>({ musicPlaying: false, toggleMusic: () => {} });

export const useAudio = () => useContext(AudioCtx);

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/bg-music.mp3");
      audioRef.current.loop = true;
    }
    if (musicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setMusicPlaying((v) => !v);
  }, [musicPlaying]);

  return <AudioCtx.Provider value={{ musicPlaying, toggleMusic }}>{children}</AudioCtx.Provider>;
};
