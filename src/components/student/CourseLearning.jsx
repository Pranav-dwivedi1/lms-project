import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import courses from "../../data/courses.json";

import VideoPlayer from "../../components/student/VideoPlayer";
import LessonSidebar from "../../components/student/LessonSidebar";
import ProgressBar from "../../components/student/ProgressBar";
import RatingSection from "../../components/student/RatingSection";
import ContinueLearningCard from "../../components/student/ContinueLearningCard";
import LearningStats from "../../components/student/LearningStats";
import RecentCourses from "../../components/student/RecentCourses";

const CourseLearning = () => {
  const { id } = useParams();

  // FIND COURSE
  const selectedCourse = courses.find(
    (course) => course.id === id
  );

  // SAFETY CHECK
  if (!selectedCourse) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white text-2xl">
        Course Not Found
      </div>
    );
  }

  // LESSONS
  const lessonsData =
    selectedCourse.courseContent || [];

  // CURRENT LESSON
  const [currentLesson, setCurrentLesson] =
    useState(lessonsData[0]);

  // COMPLETED LESSONS
  const [completedLessons, setCompletedLessons] =
    useState(() => {
      const saved = localStorage.getItem(
        `completedLessons-${id}`
      );

      return saved ? JSON.parse(saved) : [];
    });

  // SAVE PROGRESS
  useEffect(() => {
    localStorage.setItem(
      `completedLessons-${id}`,
      JSON.stringify(completedLessons)
    );
  }, [completedLessons, id]);

  // MARK COMPLETE
  const markLessonComplete = () => {
    if (
      currentLesson &&
      !completedLessons.includes(currentLesson.id)
    ) {
      setCompletedLessons((prev) => [
        ...prev,
        currentLesson.id,
      ]);
    }
  };

  // PROGRESS
  const progress = useMemo(() => {
    if (!lessonsData.length) return 0;

    return Math.round(
      (completedLessons.length /
        lessonsData.length) *
        100
    );
  }, [completedLessons, lessonsData]);

  // RECENT COURSES
  const recentCourses = courses.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-950 p-6">

      <div className="mx-auto max-w-7xl space-y-6">

        {/* TOP BANNER */}
        <ContinueLearningCard
          course={{
            title: selectedCourse.title,
          }}
        />

        {/* STATS */}
        <LearningStats />

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* LEFT SIDE */}
          <div className="space-y-6 lg:col-span-2">

            {/* VIDEO PLAYER */}
            <VideoPlayer
              currentLesson={currentLesson}
            />

            {/* PROGRESS */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

              <div className="flex items-center justify-between mb-5">

                <h2 className="text-xl font-bold text-white">
                  Course Progress
                </h2>

                <button
                  onClick={markLessonComplete}
                  className="rounded-2xl bg-indigo-500 px-5 py-3 text-white font-semibold hover:bg-indigo-600 transition-all"
                >
                  Mark Complete
                </button>
              </div>

              <ProgressBar progress={progress} />
            </div>

            {/* WHAT YOU LEARN */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

              <h2 className="text-2xl font-bold text-white">
                What You’ll Learn
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">

                {selectedCourse.outcomes?.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="rounded-2xl bg-slate-800 p-4 text-slate-300"
                    >
                      ✅ {item}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* RATING */}
            <RatingSection />
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* LESSONS */}
            <LessonSidebar
              lessons={lessonsData}
              currentLesson={currentLesson}
              setCurrentLesson={setCurrentLesson}
              completedLessons={completedLessons}
            />

            {/* RECENT COURSES */}
            <RecentCourses
              courses={recentCourses}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLearning;