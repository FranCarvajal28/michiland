import { useCallback, useEffect, useRef, useState } from "react";
import StoryViewer from "../components/StoryViewer";

const VIDEO_AUDIO_SERIES_ID = "himym";

function DestinationScreen({ destination, eyebrow, onBack }) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoStoryActive, setIsVideoStoryActive] = useState(false);
  const audioRef = useRef(null);
  const shouldUseVideoAudioOnly = destination.id === VIDEO_AUDIO_SERIES_ID;

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return undefined;
    }

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [destination.music]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (shouldUseVideoAudioOnly && isVideoStoryActive) {
      audio.pause();
      return;
    }

    audio.volume = 0.36;
    audio.play().catch(() => {
      // Algunos navegadores piden una interaccion antes de activar audio.
    });
  }, [destination.music, isVideoStoryActive, shouldUseVideoAudioOnly]);

  useEffect(() => {
    setIsVideoStoryActive(false);
  }, [destination.id]);

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.muted = isMuted;
    }
  }, [isMuted]);

  function toggleMute() {
    const audio = audioRef.current;
    const nextMuted = !isMuted;

    setIsMuted(nextMuted);

    if (audio) {
      audio.muted = nextMuted;
      audio.play().catch(() => {});
    }
  }

  const handleActiveStoryChange = useCallback(
    (story) => {
      if (shouldUseVideoAudioOnly) {
        setIsVideoStoryActive(story.type === "video");
      }
    },
    [shouldUseVideoAudioOnly],
  );

  return (
    <main
      className={`destination-screen ${
        destination.variant === "finale" ? "destination-screen--finale" : ""
      }`}
    >
      <StoryViewer
        title={destination.title}
        stories={destination.stories}
        eyebrow={eyebrow}
        variant={destination.variant}
        videoMuted={!shouldUseVideoAudioOnly}
        onActiveStoryChange={handleActiveStoryChange}
        onClose={onBack}
      />

      <button className="mute-button" type="button" onClick={toggleMute}>
        {isMuted ? "Activar sonido" : "Silenciar"}
      </button>

      {destination.music && (
        <audio ref={audioRef} src={destination.music} loop preload="auto" />
      )}
    </main>
  );
}

export default DestinationScreen;
