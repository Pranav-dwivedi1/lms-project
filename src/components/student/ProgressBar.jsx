import React from "react";

const ProgressBar = ({ progress }) => {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <p className="text-slate-300 font-medium">Course Progress</p>

        <p className="text-indigo-400 font-semibold">
          {progress}%
        </p>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;