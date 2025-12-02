import React from 'react';
import Header from '../components/Header.jsx';
import TrackList from '../components/TrackList';
import { useQuery } from '@tanstack/react-query';
import { fetchNewest, fetchPopular, fetchDjMixes } from '../services/MelodifyService';

const HomeScreen = () => {
  const { data: newest, isLoading: isLoadingNewest, error: errorNewest } = useQuery({ queryKey: ['newest'], queryFn: fetchNewest });
  const { data: popular, isLoading: isLoadingPopular, error: errorPopular } = useQuery({ queryKey: ['popular'], queryFn: fetchPopular });
  const { data: djMixes, isLoading: isLoadingDjMixes, error: errorDjMixes } = useQuery({ queryKey: ['djMixes'], queryFn: fetchDjMixes });

  const isLoading = isLoadingNewest || isLoadingPopular || isLoadingDjMixes;
  const error = errorNewest || errorPopular || errorDjMixes;

  return (
    <div className="min-h-screen p-8">
      <Header />
      {isLoading && <p className="text-center mt-8">Loading your personal soundscape...</p>}
      {error && <p className="text-center text-red-500 mt-8">Oops! We hit a snag. Please try again later.</p>}
      {!isLoading && !error && (
        <div className="space-y-12 mt-8">
          <TrackList title="Newest Releases" tracks={newest} />
          <TrackList title="Popular Right Now" tracks={popular} />
          <TrackList title="Fresh DJ Mixes" tracks={djMixes} />
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
