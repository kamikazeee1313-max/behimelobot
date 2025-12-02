import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import usePlayerStore from '../stores/PlayerStore';
import { FaChevronDown } from 'react-icons/fa';

const PlayerScreen = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const trackId = searchParams.get('trackId');

  const queryClient = useQueryClient();

  const allTracks = useMemo(() => {
    const newest = queryClient.getQueryData(['newest']) || [];
    const popular = queryClient.getQueryData(['popular']) || [];
    const djMixes = queryClient.getQueryData(['djMixes']) || [];
    return [...newest, ...popular, ...djMixes];
  }, [queryClient]);

  const { currentTrack, actions } = usePlayerStore();

  useEffect(() => {
    const targetTrackId = trackId ? parseInt(trackId) : null;

    if (targetTrackId) {
      if (currentTrack?.id !== targetTrackId) {
        const trackToPlay = allTracks.find(t => t.id === targetTrackId);
        if (trackToPlay) {
          actions.play(trackToPlay, allTracks);
        }
      }
    } else if (currentTrack) {
      navigate(`/player?trackId=${currentTrack.id}`, { replace: true });
    }
  }, [trackId, allTracks, currentTrack, actions, navigate]);

  if (!currentTrack) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <p>No track is currently playing. <Link to="/" className="text-purple-400 hover:underline">Go Home</Link></p>
      </div>
    );
  }

  return (
    <div 
        className="min-h-screen bg-cover bg-center" 
        style={{ backgroundImage: `url(https://picsum.photos/seed/${currentTrack.id}/1200)` }}
    >
      <div className="min-h-screen bg-black/60 backdrop-blur-xl flex flex-col items-center justify-center text-white p-4 pb-24">
        <div className="absolute top-6 left-6">
          <Link to="/">
            <FaChevronDown className="text-3xl text-white/70 hover:text-white transition-colors" />
          </Link>
        </div>
        <div className="text-center">
          <img 
            src={`https://picsum.photos/seed/${currentTrack.id}/400`} 
            alt={currentTrack.title} 
            className="w-80 h-80 rounded-lg shadow-lg mx-auto mb-6 shadow-[0_0_40px_theme(colors.purple.500)]"
          />
          <h1 className="text-4xl font-bold">{currentTrack.title}</h1>
          <p className="text-xl text-gray-300 mt-2">{currentTrack.artist}</p>
        </div>
      </div>
    </div>
  );
};

export default PlayerScreen;
