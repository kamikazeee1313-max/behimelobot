import { create } from 'zustand';

const usePlayerStore = create((set, get) => ({
  tracklist: [],
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  actions: {
    play: (track, tracklist) => {
      const { currentTrack: current } = get();
      if (current?.id !== track.id) {
        set({ 
          currentTrack: track, 
          isPlaying: true, 
          currentTime: 0,
          duration: 0
        });
        if (tracklist) {
          set({ tracklist });
        }
      } else {
        get().actions.togglePlay();
      }
    },
    pause: () => set({ isPlaying: false }),
    togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    setCurrentTime: (time) => set({ currentTime: time }),
    setDuration: (duration) => set({ duration: duration }),
    playNextTrack: () => {
      const { tracklist, currentTrack } = get();
      if (tracklist.length > 0) {
        const currentIndex = tracklist.findIndex(t => t.id === currentTrack.id);
        const nextTrack = tracklist[(currentIndex + 1) % tracklist.length];
        if (nextTrack) {
          get().actions.play(nextTrack);
        }
      }
    },
    playPreviousTrack: () => {
      const { tracklist, currentTrack } = get();
      if (tracklist.length > 0) {
        const currentIndex = tracklist.findIndex(t => t.id === currentTrack.id);
        const previousTrack = tracklist[(currentIndex - 1 + tracklist.length) % tracklist.length];
        if (previousTrack) {
          get().actions.play(previousTrack);
        }
      }
    },
  },
}));

export default usePlayerStore;
