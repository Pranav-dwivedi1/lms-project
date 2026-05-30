import {
  CheckCircle,
  Clock,
  Lock,
  PlayCircle,
  Star,
  Users,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../../components/ui/Button";
import PageHeader from "../../components/ui/PageHeader";

import { getCourseById } from "../../services/courseService";
import { useAuth } from "../../context/AuthContext";

function CourseLearning() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);

  const [currentLesson, setCurrentLesson] = useState(null);

  const [videoProgress, setVideoProgress] = useState(0);

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem(`completedLessons-${id}`);

    return saved ? JSON.parse(saved) : [];
  });

  const [isExpired, setIsExpired] = useState(false);

  // CHECK COURSE EXPIRATION
  useEffect(() => {
    if (!user) return;

    const students = JSON.parse(localStorage.getItem("students")) || [];
    const currentStudent = students.find((item) => item.email === user.email);
    const enrolledCourse = currentStudent?.enrolledCourses?.find(
      (c) => c.id === id,
    );

    if (enrolledCourse && new Date(enrolledCourse.expiresAt) < new Date()) {
      setIsExpired(true);
    }
  }, [id, user]);

  // LOAD COURSE
  useEffect(() => {
    const loadCourse = async () => {
      try {
        const data = await getCourseById(id);

        setCourse(data);

        if (data?.courseContent?.length > 0) {
          setCurrentLesson(data.courseContent[0]);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadCourse();
  }, [id]);

  // SAVE PROGRESS
  useEffect(() => {
    localStorage.setItem(
      `completedLessons-${id}`,
      JSON.stringify(completedLessons),
    );
  }, [completedLessons, id]);

  // MARK LESSON COMPLETE
  const markLessonComplete = () => {
    if (currentLesson && !completedLessons.includes(currentLesson.id)) {
      setCompletedLessons((prev) => [...prev, currentLesson.id]);
    }
  };

  // PROGRESS
  const progress = videoProgress;

  const handleVideoProgress = (progressValue) => {
    setVideoProgress(progressValue);

    // SAVE INTO STUDENTS
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    const students = JSON.parse(localStorage.getItem("students")) || [];

    const updatedStudents = students.map((student) => {
      if (student.email === loggedInUser?.email) {
        const enrolledCourses = student.enrolledCourses || [];

        const updatedCourses = enrolledCourses.map((courseItem) =>
          courseItem.id === id
            ? {
                ...courseItem,
                progress: progressValue,
              }
            : courseItem,
        );

        return {
          ...student,
          enrolledCourses: updatedCourses,
        };
      }

      return student;
    });

    localStorage.setItem("students", JSON.stringify(updatedStudents));
  };
  // LOADING
  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-500 text-lg">Loading course...</p>
      </div>
    );
  }

  // COURSE EXPIRED
  if (isExpired) {
    return (
      <div className="space-y-8">
        <PageHeader
          eyebrow="Course Access"
          title="Access Expired"
          description="This course access has expired."
        />

        <div className="mx-auto max-w-2xl rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
          <h2 className="text-3xl font-bold text-red-900">
            Course Access Expired
          </h2>

          <p className="mt-4 text-lg text-red-700">
            Your access to this course expired. Premium courses are valid for 6
            months from the enrollment date.
          </p>

          <Button
            onClick={() => navigate("/student/my-courses")}
            className="mt-6"
          >
            View My Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <PageHeader
        eyebrow="Learning Room"
        title={course.title}
        description={course.description}
      />

      {/* TOP STATS */}
      <div className="grid gap-5 md:grid-cols-4">
        <div className="rounded-3xl bg-slate-900 p-5 text-white border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Progress</p>

              <h2 className="text-3xl font-bold mt-2">{progress}%</h2>
            </div>

            <CheckCircle className="text-green-400" />
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-5 text-white border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Lessons</p>

              <h2 className="text-3xl font-bold mt-2">{course.lessons}</h2>
            </div>

            <PlayCircle className="text-indigo-400" />
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-5 text-white border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Students</p>

              <h2 className="text-3xl font-bold mt-2">{course.students}</h2>
            </div>

            <Users className="text-cyan-400" />
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-5 text-white border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Rating</p>

              <h2 className="text-3xl font-bold mt-2">{course.rating}</h2>
            </div>

            <Star className="text-yellow-400" />
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          {/* VIDEO PLAYER */}
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl">
            <div className="aspect-video w-full bg-black">
              {currentLesson?.video ? (
                <video
                  controls
                  onTimeUpdate={(e) => {
                    const video = e.target;
                    if (video.duration) {
                      const progressValue = Math.round(
                        (video.currentTime / video.duration) * 100,
                      );
                      handleVideoProgress(progressValue);
                    }
                  }}
                  className="w-full h-full object-cover"
                  src={currentLesson.video}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-white">
                  No video available
                </div>
              )}
            </div>

            {/* VIDEO CONTENT */}
            <div className="p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold">{currentLesson?.title}</h2>

                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {currentLesson?.description}
                  </p>
                </div>

                <Button onClick={markLessonComplete}>Mark Complete</Button>
              </div>

              {/* PROGRESS BAR */}
              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-slate-400">Course Progress</p>

                  <p className="text-indigo-400 font-semibold">{progress}%</p>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ABOUT COURSE */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white">
            <h2 className="text-2xl font-bold">What You’ll Learn</h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {course.outcomes?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-2xl bg-slate-800 p-4"
                >
                  <CheckCircle size={18} className="mt-1 text-green-400" />

                  <p className="text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="rounded-3xl border border-slate-800 bg-slate-900 p-5 text-white h-fit sticky top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Course Content</h2>

            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Clock size={15} />
              {course.duration}
            </div>
          </div>

          {/* LESSONS */}
          <div className="mt-6 space-y-3">
            {course.courseContent?.map((lesson, index) => {
              const completed = completedLessons.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  disabled={lesson.locked}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                    currentLesson?.id === lesson.id
                      ? "border-indigo-500 bg-indigo-500/20"
                      : "border-slate-800 bg-slate-800 hover:bg-slate-700"
                  } ${lesson.locked ? "cursor-not-allowed opacity-60" : ""}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">
                        Lesson {index + 1}
                      </p>

                      <h3 className="mt-1 font-semibold">{lesson.title}</h3>
                    </div>

                    <div>
                      {completed ? (
                        <CheckCircle className="text-green-400" size={18} />
                      ) : lesson.locked ? (
                        <Lock className="text-red-400" size={18} />
                      ) : (
                        <PlayCircle className="text-indigo-400" size={18} />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CourseLearning;
