import React, { useEffect, useState } from 'react';
import { Music, Music2, Music3, Music4 } from 'lucide-react';

const MusicAnimationSidebar = ({ isCollapsed }) => {
  const [musicIcons, setMusicIcons] = useState([]);

  // Generate random music icons with different properties
  const generateMusicIcon = (id) => ({
    id,
    x: Math.random() * 100, // Random horizontal position (0-100%)
    y: Math.random() * 100, // Random vertical position (0-100%)
    size: Math.random() * 12 + 8, // Random size between 8-20px
    delay: Math.random() * 5, // Random animation delay (0-5s)
    duration: Math.random() * 8 + 6, // Random animation duration (6-14s)
    opacity: Math.random() * 0.6 + 0.2, // Random opacity (0.2-0.8)
    icon: [Music, Music2, Music3, Music4][Math.floor(Math.random() * 4)], // Random icon
    direction: Math.random() > 0.5 ? 1 : -1, // Random direction (up or down)
  });

  // Initialize music icons
  useEffect(() => {
    const icons = Array.from({ length: 8 }, (_, i) => generateMusicIcon(i));
    setMusicIcons(icons);
  }, []);

  // Regenerate icons when sidebar collapses/expands
  useEffect(() => {
    const timer = setTimeout(() => {
      setMusicIcons(prev => prev.map(icon => generateMusicIcon(icon.id)));
    }, 2000);
    return () => clearTimeout(timer);
  }, [isCollapsed]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {musicIcons.map((icon) => {
        const IconComponent = icon.icon;
        return (
          <div
            key={icon.id}
            className="absolute animate-float"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              animationDelay: `${icon.delay}s`,
              animationDuration: `${icon.duration}s`,
              opacity: icon.opacity,
              transform: `scale(${icon.size / 16})`,
            }}
          >
            <IconComponent 
              className="text-yellow-400/60 drop-shadow-lg"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.3))',
                animation: `float-${icon.direction > 0 ? 'up' : 'down'} ${icon.duration}s ease-in-out infinite ${icon.delay}s`,
              }}
            />
          </div>
        );
      })}
      
      {/* Additional floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-yellow-400/40 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 4 + 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default MusicAnimationSidebar;
