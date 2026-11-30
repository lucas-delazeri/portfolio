import { useRef, useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { soundoff, soundon } from "./assets/icons";

import { Home, About, Projects, Contact } from "./pages";

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.15);
  const audioRef = useRef(null);

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);

    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Could not play the background music:", error);
      }
      return;
    }

    audio.pause();
  };

  return (
    <div>
        <h1 className="bg-slate-300/20">
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/about" element={<About/>} />
                    <Route path="/projects" element={<Projects/>} />
                    <Route path="/contact" element={<Contact/>} />
                </Routes>
            </Router>
        </h1>
        <div className="fixed bottom-6 right-6 z-20 flex items-center gap-2 rounded-full bg-white/80 p-2 shadow-md">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlaying ? "Desativar música" : "Ativar música"}
            aria-pressed={isPlaying}
            className="rounded-full p-1"
          >
            <img
              src={isPlaying ? soundon : soundoff}
              alt=""
              className="h-8 w-8 object-contain"
            />
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            aria-label="Volume da música"
            className="w-24 cursor-pointer accent-[#5A4EF6]"
            />
        </div>
        <audio
          ref={audioRef}
          src="/song.mp3"
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => console.error("Could not load background music at /song.mp3")}
        />
    </div>
  )
}

export default App