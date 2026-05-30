import React, { useState } from "react";
import { motion } from "framer-motion";

const VideoPlayer = ({ currentLesson, onProgress }) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const handleTimeUpdate = (e) => {
    const video = e.target;
    if (video.duration) {
      const currentProgress = Math.round(
        (video.currentTime / video.duration) * 100,
      );
      setProgress(currentProgress);

      // Call the onProgress callback to update parent component
      if (onProgress) {
        onProgress(currentProgress);
      }
    }
  };

  const handleLoadedMetadata = (e) => {
    const video = e.target;
    setDuration(Math.round(video.duration));
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-800"
    >
      <div className="aspect-video w-full bg-slate-950">
        <video
          controls
          className="w-full h-full object-cover"
          src={currentLesson?.video}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
        />
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-bold text-white">
          {currentLesson?.title}
        </h2>

        <p className="text-slate-400 mt-2">{currentLesson?.description}</p>

        {/* PROGRESS BAR */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-300">Video Progress</p>
            <p className="text-sm text-slate-400">{progress}%</p>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-teal-500 to-indigo-500 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Duration: {formatTime(duration)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoPlayer;
