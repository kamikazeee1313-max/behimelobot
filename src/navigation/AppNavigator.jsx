import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomeScreen from '../screens/HomeScreen';
import PlayerScreen from '../screens/PlayerScreen.jsx';

const AppNavigator = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/player" element={<PlayerScreen />} />
    </Routes>
  );
};

export default AppNavigator;
