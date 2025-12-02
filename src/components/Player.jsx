import React, { useRef, useEffect, useState } from 'react';
import usePlayerStore from '../stores/PlayerStore';
import {
  FaPlay, FaPause, FaStepForward, FaStepBackward, FaRandom, FaVolumeUp, FaVolumeOff 
} from 'react-icons/fa';

const Player = () => {
  const audioRef = useRef(null);
  const { 
    currentTrack, isPlaying, currentTime, duration, actions 
  } = usePlayerStore();
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (currentTrack && currentTrack.url) {
      audioRef.current.src = `/${currentTrack.url}`;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback error: ", e));
      }
    }
  }, [currentTrack]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(e => console.error("Playback error: ", e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    actions.setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    actions.setDuration(audioRef.current.duration);
  };

  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    actions.setCurrentTime(e.target.value);
  };
  
  const toggleMute = () => {
    setIsMuted(!isMuted);
  }

  if (!currentTrack) {
    return null;
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/50 backdrop-blur-lg text-white p-4 flex items-center justify-between shadow-[0_-5px_20px_rgba(0,0,0,0.3)]">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={actions.playNextTrack}
      />
      
      <div className="flex items-center w-1/4">
        <img src={`https://picsum.photos/seed/${currentTrack.id}/100`} alt={currentTrack.title} className="w-14 h-14 rounded-md mr-4" />
        <div>
          <h3 className="font-semibold">{currentTrack.title}</h3>
          <p className="text-gray-400 text-sm">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex flex-col items-center w-1/2">
        <div className="flex items-center gap-6">
          <button className="text-xl hover:text-purple-400 transition-colors duration-300 shadow-[0_0_10px_theme(colors.purple.700)] rounded-full p-2"><FaRandom /></button>
          <button onClick={actions.playPreviousTrack} className="text-2xl hover:text-purple-400 transition-colors duration-300 shadow-[0_0_10px_theme(colors.purple.700)] rounded-full p-2"><FaStepBackward /></button>
          <button 
            onClick={actions.togglePlay} 
            className="text-4xl bg-purple-600 hover:bg-purple-500 rounded-full p-3 shadow-[0_0_15px_theme(colors.purple.500)] transition-all duration-300"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button onClick={actions.playNextTrack} className="text-2xl hover:text-purple-400 transition-colors duration-300 shadow-[0_0_10px_theme(colors.purple.700)] rounded-full p-2"><FaStepForward /></button>
        </div>
        <div className="w-full flex items-center gap-2 mt-2">
            <span className="text-xs text-gray-400">{formatTime(currentTime)}</span>
            <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-purple-500"
            />
            <span className="text-xs text-gray-400">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center w-1/4 justify-end">
        <button onClick={toggleMute} className="text-xl mr-2">
            {isMuted ? <FaVolumeOff/> : <FaVolumeUp/>}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="w-24 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer range-sm accent-purple-500"
        />
      </div>
    </div>
  );
};

export default Player;
