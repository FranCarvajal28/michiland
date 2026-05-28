import { useEffect, useRef, useState } from "react";
import complicadaMusic from "../assets/music/complicada.mp3";

const NORMAL_VOLUME = 0.34;
const FADE_DURATION = 700;

function fadeAudio(audio, targetVolume, onDone) {
  const startVolume = audio.volume;
  const startedAt = Date.now();

  const interval = window.setInterval(() => {
    const progress = Math.min((Date.now() - startedAt) / FADE_DURATION, 1);
    audio.volume = startVolume + (targetVolume - startVolume) * progress;

    if (progress === 1) {
      window.clearInterval(interval);
      onDone?.();
    }
  }, 40);

  return () => window.clearInterval(interval);
}

function GlobalMusic({ shouldPause }) {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || shouldPause || isMuted) {
      return undefined;
    }

    audio.play().catch(() => {
      // El navegador puede esperar a la primera interaccion del usuario.
    });

    return fadeAudio(audio, NORMAL_VOLUME);
  }, [isMuted, shouldPause]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || (!shouldPause && !isMuted)) {
      return undefined;
    }

    return fadeAudio(audio, 0, () => {
      audio.pause();
    });
  }, [isMuted, shouldPause]);

  function toggleMute() {
    setIsMuted((current) => !current);
  }

  return (
    <>
      <audio ref={audioRef} src={complicadaMusic} loop preload="auto" />
      <button className="global-mute-button" type="button" onClick={toggleMute}>
        {isMuted ? "Activar música" : "Silenciar música"}
      </button>
    </>
  );
}

export default GlobalMusic;
