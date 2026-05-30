import React from "react";
import { FaCheckCircle, FaLock } from "react-icons/fa";

const LessonSidebar = ({
  lessons,
  currentLesson,
  setCurrentLesson,
  completedLessons,
}) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-5 border border-slate-800 h-full">
      <h2 className="text-xl font-bold text-white mb-5">
        Course Lessons
      </h2>

      <div className="space-y-3">
        {lessons.map((lesson) => {
          const completed = completedLessons.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              onClick={() => setCurrentLesson(lesson)}
              className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${
                currentLesson.id === lesson.id
                  ? "bg-indigo-500/20 border-indigo-500"
                  : "bg-slate-800 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-white font-medium">
                  {lesson.title}
                </p>

                {completed ? (
                  <FaCheckCircle className="text-green-400" />
                ) : lesson.locked ? (
                  <FaLock className="text-red-400" />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LessonSidebar;