import React, { useState, useEffect } from 'react';
import { Play, Pause, Download, Trash2, Music } from 'lucide-react';

const CardForMusicReusable = ({
  // File information
  fileName = "summer_vibes.mp3",
  artistName = "Nora Sehar",
  fileSize = "4.2 MB",
  date = "2024-01-15",
  duration = "3:24",
  fileFormat = "MP3",
  
  // Styling
  className = "",
  
  // Action handlers
  onPlay = null,
  onDownload = null,
  onDelete = null,
  
  // Custom icons (optional)
  musicIcon = null,
  playIcon = null,
  downloadIcon = null,
  deleteIcon = null,
  
  // Additional props
  ...props
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);

  // Convert duration string to seconds (e.g., "3:24" -> 204)
  const durationToSeconds = (duration) => {
    const [minutes, seconds] = duration.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  // Convert seconds to duration string (e.g., 204 -> "3:24")
  const secondsToDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Initialize total duration
  useEffect(() => {
    setTotalDuration(durationToSeconds(duration));
  }, [duration]);

  // Simulate progress when playing
  useEffect(() => {
    let interval;
    if (isPlaying && currentTime < totalDuration) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, totalDuration]);

  const handlePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (onPlay) {
        onPlay({ fileName, artistName, duration });
      }
    }
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * totalDuration;
    setCurrentTime(newTime);
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload({ fileName, artistName, fileSize });
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete({ fileName, artistName });
    }
  };

  return (
    <div className='p-4 sm:p-6 md:p-8 bg-black rounded-lg'>
      <div 
        className={`bg-black border border-[#AEABD887] rounded-lg p-3 sm:p-4 w-full transition-all duration-500 group relative overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/20 hover:border-yellow-400/50 ${className}`}
        {...props}
      >
        {/* Gradient overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"
          style={{
            background:
              "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
          }}
        />
        {/* Content wrapper to stay above gradient */}
        <div className="relative z-10">
      {/* Top Section - File Name and Artist */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-2 sm:space-x-3 flex-1 min-w-0">
          {/* Music Icon */}
          <div className="flex-shrink-0 mt-1">
            {musicIcon || <Music className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />}
          </div>
          
          {/* File Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium font-poppins text-[0.9rem] sm:text-[0.9575rem] truncate">
              {fileName}
            </h3>
            <p className="text-gray-300 text-[0.75rem] sm:text-[0.8206rem] font-poppins mt-1 truncate">
              {artistName}
            </p>
          </div>
        </div>
        
        {/* File Format Tag */}
        <div className="flex-shrink-0 ml-2">
          <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[0.7rem] sm:text-xs font-medium bg-gray-800 text-white border-2 border-primary-500">
            {fileFormat}
          </span>
        </div>
      </div>

      {/* Middle Section - File Details */}
      <div className="space-y-1 mb-3 sm:mb-4">
        <div className="flex justify-between text-[0.75rem] sm:text-[0.8206rem] font-poppins text-gray-300">
          {/* <span>File Size:</span> */}
          <span>{fileSize}</span>
        </div>
        <div className="flex justify-between text-[0.75rem] sm:text-[0.8206rem] font-poppins text-gray-300">
          {/* <span>Date:</span> */}
          <span>{date}</span>
        </div>
        <div className="flex justify-between text-[0.75rem] sm:text-[0.8206rem] font-poppins text-gray-300">
          {/* <span>Duration:</span> */}
          <span>{duration}</span>
        </div>
      </div>

      {/* Bottom Section - Controls */}
      <div className="border border-purple-300/30 rounded-lg p-1.5 sm:p-2">
        {isPlaying ? (
          /* Playing State - Progress Bar */
          <div className="space-y-2">
            {/* Progress Bar Row */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Play/Pause Button - Left Side */}
              <button
                onClick={handlePlay}
                className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors flex-shrink-0"
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-white fill-white" />
                ) : (
                  <Play className="w-4 h-4 text-white fill-white" />
                )}
              </button>

              {/* Progress Bar - Center */}
              <div 
                className="flex-1 h-2 bg-gray-700 rounded-full cursor-pointer relative overflow-hidden"
                onClick={handleProgressClick}
              >
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / totalDuration) * 100}%` }}
                />
              </div>

              {/* Download and Delete Buttons - Right Side */}
              <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
                <button
                  onClick={handleDownload}
                  className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors"
                  title="Download"
                >
                  {downloadIcon || <Download className="w-4 h-4 text-white" />}
                </button>

                <button
                  onClick={handleDelete}
                  className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors"
                  title="Delete"
                >
                  {deleteIcon || <Trash2 className="w-4 h-4 text-yellow-400" />}
                </button>
              </div>
            </div>
            
            {/* Time Display */}
            <div className="text-[0.7rem] sm:text-xs text-gray-300 font-poppins text-center">
              {secondsToDuration(currentTime)} / {duration}
            </div>
          </div>
        ) : (
          /* Not Playing State - Regular Controls */
          <div className="flex items-center justify-between">
            {/* Play Button - Left Side */}
            <button
              onClick={handlePlay}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors"
              title="Play"
            >
              {playIcon || <Play className="w-4 h-4 text-[1.0944rem] font-poppins text-white fill-white" />}
            </button>

            {/* Download and Delete Buttons - Right Side */}
            <div className="flex items-center space-x-1 sm:space-x-2">
              {/* Download Button */}
              <button
                onClick={handleDownload}
                className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors"
                title="Download"
              >
                {downloadIcon || <Download className="w-4 h-4 text-white" />}
              </button>

              {/* Delete Button */}
              <button
                onClick={handleDelete}
                className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-700 transition-colors"
                title="Delete"
              >
                {deleteIcon || <Trash2 className="w-4 h-4 text-yellow-400" />}
              </button>
            </div>
          </div>
        )}
      </div>
        </div>
      </div>
    </div>
  );
};

export default CardForMusicReusable;
