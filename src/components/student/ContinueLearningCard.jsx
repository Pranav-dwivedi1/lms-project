import React from "react";

const ContinueLearningCard = ({ course }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl p-6 text-white shadow-xl">
      <p className="text-sm uppercase tracking-wider mb-2">
        Continue Learning
      </p>

      <h2 className="text-3xl font-bold mb-3">
        {course?.title}
      </h2>

      <p className="text-white/80 mb-5">
        Resume from your last lesson.
      </p>

      <button className="bg-white text-slate-900 px-5 py-3 rounded-2xl font-semibold hover:scale-105 transition-all">
        Resume Course
      </button>
    </div>
  );
};

export default ContinueLearningCard;