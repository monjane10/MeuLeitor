import React from "react";
import { PlayerProvider } from "./src/hooks/usePlayer";
import { ThemeProvider } from "./src/theme/ThemeContext";
import Navigation from "./src/navigation/Navigation";

export default function App() {
  return (
    <ThemeProvider>
      <PlayerProvider>
        <Navigation />
      </PlayerProvider>
    </ThemeProvider>
  );
}