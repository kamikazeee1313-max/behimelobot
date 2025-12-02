const fetchNewest = async () => {
  // In a real application, you would fetch this data from an API
  return [
    { id: 1, title: 'Track 1', artist: 'Artist 1', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 2, title: 'Track 2', artist: 'Artist 2', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  ];
};

const fetchPopular = async () => {
  return [
    { id: 3, title: 'Track 3', artist: 'Artist 3', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { id: 4, title: 'Track 4', artist: 'Artist 4', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  ];
};

const fetchDjMixes = async () => {
  return [
    { id: 5, title: 'Track 5', artist: 'Artist 5', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    { id: 6, title: 'Track 6', artist: 'Artist 6', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  ];
};

export { fetchNewest, fetchPopular, fetchDjMixes };
