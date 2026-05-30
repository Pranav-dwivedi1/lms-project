import React from "react";

const RecentCourses = ({ courses }) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
      <h2 className="text-xl font-bold text-white mb-5">
        Recently Watched
      </h2>

      <div className="space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center gap-4 bg-slate-800 rounded-2xl p-4 hover:bg-slate-700 transition-all"
          >
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-20 h-16 rounded-xl object-cover"
            />

            <div className="flex-1">
              <h3 className="text-white font-semibold">
                {course.title}
              </h3>

              <p className="text-slate-400 text-sm">
                {course.instructor}
              </p>
            </div>

            <button className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:bg-indigo-600 transition-all">
              Resume
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCourses;