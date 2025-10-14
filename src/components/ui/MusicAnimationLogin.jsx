import React, { useEffect, useState } from 'react';
import { Music, Music2, Music3, Music4 } from 'lucide-react';

const MusicAnimationLogin = () => {
  const [musicIcons, setMusicIcons] = useState([]);

  // Generate random music icons with much larger sizes for login page
  const generateMusicIcon = (id) => ({
    id,
    x: Math.random() * 100, // Random horizontal position (0-100%)
    y: Math.random() * 100, // Random vertical position (0-100%)
    size: Math.random() * 40 + 40, // Random size between 40-80px (much larger)
    delay: Math.random() * 8, // Random animation delay (0-8s)
    duration: Math.random() * 15 + 10, // Random animation duration (10-25s)
    opacity: Math.random() * 0.8 + 0.4, // Random opacity (0.4-1.2)
    icon: [Music, Music2, Music3, Music4][Math.floor(Math.random() * 4)], // Random icon
    direction: Math.random() > 0.5 ? 1 : -1, // Random direction (up or down)
    scale: Math.random() * 0.8 + 1.0, // Random scale (1.0-1.8)
    moveX: Math.random() * 200 - 100, // Random horizontal movement (-100 to 100)
    moveY: Math.random() * 200 - 100, // Random vertical movement (-100 to 100)
  });

  // Initialize music icons with more icons for better coverage
  useEffect(() => {
    const icons = Array.from({ length: 15 }, (_, i) => generateMusicIcon(i));
    setMusicIcons(icons);
  }, []);

  // Regenerate icons periodically for more dynamic effect
  useEffect(() => {
    const interval = setInterval(() => {
      setMusicIcons(prev => prev.map(icon => generateMusicIcon(icon.id)));
    }, 12000); // Regenerate every 12 seconds for more dynamic effect
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {musicIcons.map((icon) => {
        const IconComponent = icon.icon;
        return (
          <div
            key={icon.id}
            className="absolute"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              animationDelay: `${icon.delay}s`,
              animationDuration: `${icon.duration}s`,
              opacity: icon.opacity,
              transform: `scale(${icon.scale})`,
              animation: `float-large-${icon.direction > 0 ? 'up' : 'down'} ${icon.duration}s ease-in-out infinite ${icon.delay}s`,
            }}
          >
            <IconComponent 
              className="text-yellow-400/80 drop-shadow-2xl"
              style={{
                width: `${icon.size}px`,
                height: `${icon.size}px`,
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.7)) brightness(1.1)',
                animation: `music-glow-large 5s ease-in-out infinite ${icon.delay}s, float-move ${icon.duration}s linear infinite ${icon.delay}s`,
              }}
            />
          </div>
        );
      })}
      
      {/* Additional floating particles - larger and more for login */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute bg-yellow-400/50 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 6 + 3}s`,
            filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.6))',
          }}
        />
      ))}

      {/* Large floating musical notes */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={`note-${i}`}
          className="absolute text-yellow-400/40 animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 16}px`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 4 + 2}s`,
            filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.4))',
          }}
        >
          ♪
        </div>
      ))}
    </div>
  );
};

export default MusicAnimationLogin;
