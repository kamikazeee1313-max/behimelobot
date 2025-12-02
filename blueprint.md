# Behimelobot PWA Blueprint

## Overview

Behimelobot is a Progressive Web App (PWA) that allows users to stream music from the Melodify service. It is a modern, responsive, and performant application built with React, Vite, and Tailwind CSS.

## Features

*   **Music Streaming:** Users can search for and play music.
*   **Playlists:** Users can browse curated playlists and categories.
*   **Player:** A full-featured music player with a glassmorphism UI and audio visualizer.
*   **Offline Access:** The app will be a PWA, allowing for offline access and installation on devices.
*   **State Management:** Global state management is handled by Zustand, and server state is managed with React Query.

## Project Structure

```
/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   └── PlayerScreen.js
│   ├── services/
│   │   └── MelodifyService.js
│   ├── stores/
│   │   └── PlayerStore.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Current Plan

1.  **Port `Melodify.js`:** Convert the provided Node.js code to a browser-compatible `MelodifyService.js` using `fetch`.
2.  **Set up State Management:** Create a `PlayerStore.js` using Zustand for player state.
3.  **Implement Routing:** Configure `AppNavigator.js` with `react-router-dom`.
4.  **Build UI:**
    *   Create the `HomeScreen` to display music categories.
    *   Create the `PlayerScreen` with a glassmorphism UI and player controls.
5.  **Assemble the App:** Combine all the pieces in `App.jsx` and `main.jsx`, including providers for React Query.
6.  **Styling:** Set up Tailwind CSS for styling the application.
