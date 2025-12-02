import { create } from 'zustand';

const usePlayerStore = create((set, get) => ({
  tracklist: [],
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  actions: {
    play: (track, tracklist) => {
      const newState = { currentTrack: track, isPlaying: true };
      if (tracklist) {
        newState.tracklist = tracklist;
      }
      set(newState);
    },
    pause: () => set({ isPlaying: false }),
    togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    setCurrentTime: (time) => set({ currentTime: time }),
    setDuration: (duration) => set({ duration: duration }),
    playNextTrack: () => {
      const { tracklist, currentTrack } = get();
      if (tracklist.length > 0) {
        const currentIndex = tracklist.findIndex(t => t.id === currentTrack.id);
        const nextTrack = tracklist[currentIndex + 1];
        if (nextTrack) {
          set({ currentTrack: nextTrack, isPlaying: true });
        }
      }
    },
    playPreviousTrack: () => {
      const { tracklist, currentTrack } = get();
      if (tracklist.length > 0) {
        const currentIndex = tracklist.findIndex(t => t.id === currentTrack.id);
        const previousTrack = tracklist[currentIndex - 1];
        if (previousTrack) {
          set({ currentTrack: previousTrack, isPlaying: true });
        }
      }
    },
  },
}));

export default usePlayerStore;
