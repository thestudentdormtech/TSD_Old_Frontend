import { useEffect, useRef } from "react";

const useFestivalSound = (soundUrl?: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load audio when the sound URL changes
  useEffect(() => {
    if (!soundUrl) return;

    const audio = new Audio(soundUrl);
    audio.loop = true;
    audio.volume = 0.6;

    audioRef.current = audio;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [soundUrl]);

  const play = () => {
    audioRef.current?.play().catch(() => {});
  };

  const stop = () => {
    audioRef.current?.pause();
  };

  return { play, stop };
};

export default useFestivalSound;
