import React from 'react';
import { Link } from 'react-router-dom';

const TrackList = ({ title, tracks }) => {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold mb-6 text-white">{title}</h2>
      <div className="relative">
        <div className="flex space-x-6 pb-4 overflow-x-auto">
          {tracks?.map(track => (
            <Link to={`/player?trackId=${track.id}`} key={track.id} className="group flex-shrink-0">
              <div 
                className="w-48 bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg transition-all duration-300 hover:bg-gray-700/60 hover:shadow-[0_0_25px_theme(colors.purple.500)] transform hover:-translate-y-2"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 800 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
              >
                <img 
                  src={`https://picsum.photos/seed/${track.id}/200`} 
                  alt={track.title} 
                  className="w-full h-40 object-cover rounded-md mb-4 shadow-lg"
                />
                <h3 className="font-semibold text-white truncate">{track.title}</h3>
                <p className="text-gray-400 text-sm">{track.artist}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrackList;
