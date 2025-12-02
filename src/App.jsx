import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomeScreen from './screens/HomeScreen.jsx';
import PlayerScreen from './screens/PlayerScreen';
import Player from './components/Player.jsx';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 text-white">
        <Router>
          <main className="pb-24">
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/player" element={<PlayerScreen />} />
            </Routes>
          </main>
          <Player />
        </Router>
      </div>
    </QueryClientProvider>
  );
};

export default App;
