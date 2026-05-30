import { BookOpen, Clock } from "lucide-react";

import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { formatCurrency } from "../../utils/helpers";

import PageHeader from "../../components/ui/PageHeader";

function MyCourses() {
  const { user } = useAuth();
  const [myCourses, setMyCourses] = useState([]);

  const navigate = useNavigate();

  // LOAD COURSES
  useEffect(() => {
    loadStudentCourses();
  }, []);

  

  // LOAD STUDENT COURSES
  const loadStudentCourses = () => {
    const storedLoggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const currentUser = storedLoggedInUser || user;

    const students = JSON.parse(localStorage.getItem("students")) || [];

    const student = students.find((item) => item.email === currentUser?.email);

   setMyCourses(
  student?.enrolledCourses || []
);
  };

  // OPEN COURSE
  const handleCourseOpen = (courseId) => {
    navigate(`/student/learning/${courseId}`);
  };

  // CHECK EXPIRED
  const isExpired = (course) => {
    return new Date(course.expiresAt) < new Date();
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <PageHeader
        eyebrow="My Courses"
        title="Continue Learning"
        description="Access your purchased premium courses."
      />

      {/* COURSES */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {myCourses.map((course) => (
          <div
            key={course.id}
            className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl"
          >
            {/* IMAGE */}
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-56 w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-indigo-400">
                <BookOpen size={18} />

                <p className="text-sm font-medium">Purchased Course</p>
              </div>

              <h2 className="mt-3 text-2xl font-bold text-white">
                {course.title}
              </h2>

              <p className="mt-3 line-clamp-2 text-slate-400">
                {course.description}
              </p>

              {/* PRICE */}
              <div className="mt-5">
                <p className="text-sm text-slate-500">Paid Amount</p>
                <div className="mt-3 flex items-center gap-3">
                  {course.originalPrice &&
                  course.offerPrice &&
                  course.originalPrice > course.offerPrice ? (
                    <span className="text-lg font-bold text-slate-500 line-through">
                      {formatCurrency(course.originalPrice)}
                    </span>
                  ) : null}
                  <span className="text-3xl font-black text-indigo-400">
                    {formatCurrency(course.offerPrice ?? course.price ?? 0)}
                  </span>
                </div>
                {course.originalPrice &&
                course.offerPrice &&
                course.originalPrice > course.offerPrice ? (
                  <div className="mt-3 inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                    🔥{" "}
                    {Math.round(
                      ((course.originalPrice - course.offerPrice) /
                        course.originalPrice) *
                        100,
                    )}
                    % OFF
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-300">
                <Clock size={16} />6 Months
              </div>

              {/* BUTTON */}
              <div className="mt-6">
                {isExpired(course) ? (
                  <button className="w-full rounded-2xl bg-red-500 px-5 py-4 font-semibold text-white">
                    Course Expired
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      handleCourseOpen(course.id)
                    }
                    className="w-full rounded-2xl bg-green-500 px-5 py-4 font-semibold text-white transition-all hover:scale-105"
                  >
                    Access Course
                  </button>
                )}
              </div>

              {/* EXPIRY */}
              {!isExpired(course) && (
                <p className="mt-4 text-center text-sm text-slate-400">
                  Access valid till{" "}
                  {new Date(course.expiresAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY */}
      {myCourses.length === 0 && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">
            No Purchased Courses
          </h2>

          <p className="text-slate-400">
            Enroll in a course to start learning.
          </p>
        </div>
      )}
    </div>
  );
}

export default MyCourses;
