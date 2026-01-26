type PlaybackCallbacks = {
  onTimeUpdate: (time: number) => void;
  onDuration: (duration: number) => void;
  onPlayState: (isPlaying: boolean) => void;
};

let audio: HTMLAudioElement | null = null;
let isInitialized = false;
let loadToken = 0;
let pendingCanPlayHandler: (() => void) | null = null;
let callbacks: PlaybackCallbacks | null = null;

const clearPendingCanPlay = () => {
  if (!audio || !pendingCanPlayHandler) return;
  audio.removeEventListener("canplay", pendingCanPlayHandler);
  pendingCanPlayHandler = null;
};

const scheduleAutoplay = (autoplay: boolean, token: number) => {
  if (!audio || !callbacks) return;

  clearPendingCanPlay();

  if (!autoplay) {
    callbacks.onPlayState(false);
    return;
  }

  pendingCanPlayHandler = () => {
    if (!audio || !callbacks) return;
    if (token !== loadToken) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (token === loadToken) callbacks?.onPlayState(true);
        })
        .catch((error) => {
          if (token !== loadToken) return;
          if (error?.name !== "AbortError") {
            console.error("Playback error:", error);
          }
          callbacks?.onPlayState(false);
        });
    }
  };

  audio.addEventListener("canplay", pendingCanPlayHandler, { once: true });
};

export const audioPlayer = {
  configure(nextCallbacks: PlaybackCallbacks) {
    callbacks = nextCallbacks;
  },

  init() {
    if (isInitialized) return;
    if (!callbacks) return;

    audio = new Audio();

    const handleEnded = () => callbacks?.onPlayState(false);
    const handleTimeUpdate = () => {
      if (!audio) return;
      callbacks?.onTimeUpdate(audio.currentTime);
    };
    const handleLoadedMetadata = () => {
      if (!audio) return;
      callbacks?.onDuration(audio.duration);
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    isInitialized = true;
  },

  setSource(fileUrl: string, autoplay: boolean) {
    if (!audio) return;

    loadToken += 1;
    const token = loadToken;

    audio.pause();
    audio.currentTime = 0;
    audio.src = fileUrl;
    audio.load();

    scheduleAutoplay(autoplay, token);
  },

  play() {
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => callbacks?.onPlayState(true))
        .catch((error) => {
          if (error?.name !== "AbortError") {
            console.error("Playback error:", error);
          }
          callbacks?.onPlayState(false);
        });
    }
  },

  pause() {
    if (!audio) return;
    audio.pause();
    callbacks?.onPlayState(false);
  },

  seek(time: number) {
    if (!audio) return;
    audio.currentTime = time;
    callbacks?.onTimeUpdate(time);
  },

  reset() {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.src = "";
    }

    loadToken += 1;
    clearPendingCanPlay();
    callbacks?.onPlayState(false);
    callbacks?.onTimeUpdate(0);
    callbacks?.onDuration(0);
  },
};
