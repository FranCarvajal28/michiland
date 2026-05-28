import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const IMAGE_DURATION = 5000;

function StoryViewer({
  stories = [],
  title,
  eyebrow = "Destino",
  variant,
  videoMuted = true,
  onActiveStoryChange,
  onClose,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(null);
  const videoRef = useRef(null);

  const activeStory = stories[activeIndex];
  const hasStories = stories.length > 0;

  const progressItems = useMemo(
    () =>
      stories.map((story, index) => {
        if (index < activeIndex) {
          return 100;
        }

        if (index === activeIndex) {
          return progress;
        }

        return 0;
      }),
    [activeIndex, progress, stories],
  );

  useEffect(() => {
    if (activeStory) {
      onActiveStoryChange?.(activeStory);
    }
  }, [activeStory, onActiveStoryChange]);

  const goToPrevious = useCallback(() => {
    setProgress(0);
    setActiveIndex((current) => (current === 0 ? stories.length - 1 : current - 1));
  }, [stories.length]);

  const goToNext = useCallback(() => {
    setProgress(0);
    setActiveIndex((current) => (current === stories.length - 1 ? 0 : current + 1));
  }, [stories.length]);

  useEffect(() => {
    if (!hasStories || activeStory.type !== "image") {
      return undefined;
    }

    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const nextProgress = Math.min(
        ((Date.now() - startedAt) / IMAGE_DURATION) * 100,
        100,
      );

      setProgress(nextProgress);

      if (nextProgress >= 100) {
        goToNext();
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [activeIndex, activeStory, goToNext, hasStories]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || activeStory?.type !== "video") {
      return undefined;
    }

    video.currentTime = 0;
    video.play().catch(() => {
      // El navegador puede bloquear autoplay hasta que haya interaccion.
    });

    function updateVideoProgress() {
      if (!video.duration) {
        return;
      }

      setProgress(Math.min((video.currentTime / video.duration) * 100, 100));
    }

    video.addEventListener("timeupdate", updateVideoProgress);

    return () => {
      video.pause();
      video.removeEventListener("timeupdate", updateVideoProgress);
    };
  }, [activeIndex, activeStory]);

  function handleNavigationClick(event) {
    const clickedLeftSide = event.clientX < window.innerWidth / 2;

    if (clickedLeftSide) {
      goToPrevious();
      return;
    }

    goToNext();
  }

  function handleTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) {
      return;
    }

    const distance = event.changedTouches[0].clientX - touchStartX.current;

    if (Math.abs(distance) > 45) {
      if (distance > 0) {
        goToPrevious();
      } else {
        goToNext();
      }
    }

    touchStartX.current = null;
  }

  if (!hasStories) {
    return (
      <div className="story-viewer story-viewer--empty">
        <button className="story-icon-button" type="button" onClick={onClose}>
          Cerrar
        </button>
        <p>Todavía no hay historias para este destino.</p>
      </div>
    );
  }

  return (
    <section
      className={`story-viewer ${
        variant === "finale" ? "story-viewer--finale" : ""
      }`}
      aria-label={`Historias de ${title}`}
      onClick={handleNavigationClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="story-progress" aria-hidden="true">
        {progressItems.map((itemProgress, index) => (
          <span className="story-progress__track" key={`${stories[index].src}-${index}`}>
            <span
              className="story-progress__bar"
              style={{ transform: `scaleX(${itemProgress / 100})` }}
            />
          </span>
        ))}
      </div>

      <header className="story-header">
        <div>
          {eyebrow && <p>{eyebrow}</p>}
          <h1>{title}</h1>
        </div>
        <button
          className="story-icon-button"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
        >
          Cerrar
        </button>
      </header>

      <div className="story-media">
        {activeStory.type === "image" ? (
          <img src={activeStory.src} alt={`${title} ${activeIndex + 1}`} />
        ) : (
          <video
            ref={videoRef}
            src={activeStory.src}
            autoPlay
            muted={videoMuted}
            playsInline
            controls={false}
            onEnded={goToNext}
          />
        )}
      </div>
    </section>
  );
}

export default StoryViewer;
