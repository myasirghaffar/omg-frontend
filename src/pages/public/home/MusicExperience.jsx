import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Volume2, ArrowRight } from "lucide-react";
import { CiLogin } from "react-icons/ci";
import { Link } from "react-router-dom";
import starsgolden from "../../../assets/icons/starsgolden.svg";

// demo musics (use your real musics later)
import music1 from "@/assets/images/music1.png";
import music2 from "@/assets/images/music2.png";
import music3 from "@/assets/images/music3.png";
import music4 from "@/assets/images/music4.png";
import music5 from "@/assets/images/music5.png";
import music6 from "@/assets/images/music6.png";

const tracksSeed = [
  {
    id: 1,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music1,
    src: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_8f9a0e5a7a.mp3?filename=corporate-ambient-112199.mp3",
    duration: 165,
  },
  {
    id: 2,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music2,
    src: "https://cdn.pixabay.com/download/audio/2023/02/28/audio_4d4a5854b3.mp3?filename=lofi-study-141518.mp3",
    duration: 165,
  },
  {
    id: 3,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music3,
    src: "https://cdn.pixabay.com/download/audio/2022/10/08/audio_0ab4ef8a3c.mp3?filename=deep-ambient-122900.mp3",
    duration: 165,
  },
  {
    id: 4,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music4,
    src: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_64976c9b0a.mp3?filename=abstract-future-bass-112194.mp3",
    duration: 165,
  },
  {
    id: 5,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music5,
    src: "https://cdn.pixabay.com/download/audio/2023/01/25/audio_b2b63c8b4f.mp3?filename=aesthetic-140250.mp3",
    duration: 165,
  },
  {
    id: 6,
    title: "OMG Available Tracks ",
    artist: "Genre",
    music: music6,
    src: "https://cdn.pixabay.com/download/audio/2023/03/06/audio_e1bb7b1d97.mp3?filename=midnight-stroll-141316.mp3",
    duration: 165,
  },
];

const secondsToMMSS = (s) => {
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${sec}`;
};

const Row = ({
  track,
  active,
  isPlaying,
  onPlayToggle,
  progress,
  onSeek,
  volume,
  onVolume,
}) => {
  return (
    <div className="flex items-center w-full rounded-xl border border-primary-500/20 bg-[#281F0E]/70 hover:bg-[#2D2411]/80 transition-colors">
      {/* Left block */}
      <div className="flex items-center gap-3 md:gap-4 px-4 md:px-6 py-4 md:py-5 w-full min-w-0">
        <img
          src={track.music}
          alt={track.title}
          className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover flex-shrink-0"
        />
        <div className="min-w-0 flex-1 md:min-w-[180px] md:mr-4">
          <h4 className="text-white font-semibold font-playfair tracking-wide text-sm md:text-base truncate">
            {track.title}
          </h4>
          <p className="text-gray-400 text-xs truncate">{track.artist}</p>
        </div>

        {/* Play/Pause */}
        <button
          onClick={() => onPlayToggle(track)}
          className="h-9 w-9 rounded-full bg-[#0F1116] border border-[#FFFFFF1A] flex items-center justify-center hover:bg-primary-500/20 group flex-shrink-0"
        >
          {active && isPlaying ? (
            <Pause className="h-4 w-4 text-primary-500 group-hover:text-primary-500" />
          ) : (
            <Play className="h-4 w-4 text-primary-500 group-hover:text-primary-500" />
          )}
        </button>

        {/* progress bar */}
        <div className="flex-1 mx-3 md:mx-5 min-w-0">
          <div className="h-1 w-full bg-[#ffffff1a] rounded">
            <div
              className="h-1 bg-primary-500 rounded"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        {/* duration */}
        <div className="text-xs text-gray-400 w-12 text-right flex-shrink-0">
          {secondsToMMSS(track.duration)}
        </div>

        {/* volume (icon only on mobile, slider on md+) */}
        <Volume2 className="h-4 w-4 text-gray-400 md:hidden" />
        <div className="hidden md:flex items-center gap-2 w-28 justify-end">
          <Volume2 className="h-4 w-4 text-gray-400" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => onVolume(Number(e.target.value))}
            className="w-20 accent-primary-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

const MusicExperience = () => {
  const [tracks] = useState(tracksSeed);
  const [currentId, setCurrentId] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(new Audio());

  const currentTrack = useMemo(
    () => tracks.find((t) => t.id === currentId) || null,
    [currentId, tracks]
  );

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    let raf;

    const onTime = () => {
      if (!currentTrack || !audio.duration) return;
      setProgress(audio.currentTime / currentTrack.duration);
      raf = requestAnimationFrame(onTime);
    };

    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
    };

    audio.addEventListener("ended", onEnded);
    if (playing) raf = requestAnimationFrame(onTime);

    return () => {
      audio.removeEventListener("ended", onEnded);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [playing, currentTrack]);

  const togglePlay = (track) => {
    const audio = audioRef.current;
    if (!currentTrack || currentTrack.id !== track.id) {
      // load new
      setCurrentId(track.id);
      audio.src = track.src;
      audio.currentTime = 0;
      audio.play();
      setPlaying(true);
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 relative bg-[#0A0E17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header line */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              className={`flex items-center gap-2 border border-primary-500 px-4 py-2 rounded-full mb-6 text-primary-500 text-xs font-heading font-medium px-4 py-2 rounded-full enter-in ${
                inView ? "in-view" : ""
              }`}
              style={{ "--enter-delay": "100ms" }}
            >
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Craft Your Sound
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between mb-5">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 font-heading tracking-wide mb-6 split-in text-golden-glow ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("EXPERIENCE OUR SOUND").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 20}ms` }}
              >
                {ch}
              </span>
            ))}
          </h2>
          <Link to="/music-production">
            <button
              className={`hidden md:inline-flex items-center gap-2 bg-primary-500 text-black px-4 py-3 rounded-md shadow hover:opacity-90 holo-btn enter-in ${
                inView ? "in-view" : ""
              }`}
              style={{ "--enter-delay": "80ms" }}
            >
              Music Production page <CiLogin className="h-5 w-5" />
            </button>
          </Link>
        </div>

        <div className="space-y-4">
          {tracks.map((t, idx) => (
            <div
              key={t.id}
              className={`enter-in ${inView ? "in-view" : ""}`}
              style={{ "--enter-delay": `${idx * 200}ms` }}
            >
              <Row
                track={t}
                active={currentId === t.id}
                isPlaying={playing}
                onPlayToggle={togglePlay}
                progress={currentId === t.id ? progress : 0}
                onSeek={() => {}}
                volume={volume}
                onVolume={setVolume}
              />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-2 mt-6">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={`h-8 w-8 rounded-full border border-primary-500 text-xs ${
                n === 1 ? "bg-primary-500 text-black" : "text-primary-500"
              }`}
            >
              {n}
            </button>
          ))}
          <button className="h-8 w-8 rounded-full border border-primary-500 text-primary-500 text-xs">
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default MusicExperience;
