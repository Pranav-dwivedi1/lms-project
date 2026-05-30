import {
  Bell,
  BookOpen,
  Clock,
  Trophy,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import CourseCard from "../../components/ui/CourseCard";

import PageHeader from "../../components/ui/PageHeader";

import StatCard from "../../components/ui/StatCard";

import { useAuth } from "../../context/AuthContext";

function StudentDashboard() {

  const { user } =
    useAuth();

  const [courses, setCourses] =
    useState([]);

  const [student, setStudent] =
    useState(null);

  // LOAD STUDENT
  useEffect(() => {

    if (!user) return;

    // GET STUDENTS
    const students =

      JSON.parse(

        localStorage.getItem(
          "students"
        )

      ) || [];

    // FIND CURRENT STUDENT
    const currentStudent =

      students.find(
        (item) =>

          item.email ===
          user.email
      );

    // SAVE STUDENT
    setStudent(
      currentStudent
    );

    // SET COURSES
    setCourses(

      currentStudent
        ?.enrolledCourses || []

    );

  }, [user]);

  return (

    <div className="space-y-8">

      {/* HEADER */}
      <PageHeader
        eyebrow="Student Dashboard"
        title={`Welcome back, ${user?.name || ""}`}
        description="Continue your learning journey and access your purchased courses."
      />

      {/* STATS */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Enrolled Courses"
          value={
            courses.length
          }
          icon={BookOpen}
        />

        <StatCard
          label="Weekly Study"
          value="12h"
          icon={Clock}
          tone="blue"
        />

        <StatCard
          label="Certificates"
          value="2"
          icon={Trophy}
          tone="amber"
        />

        <StatCard
          label="Notifications"
          value="4"
          icon={Bell}
          tone="rose"
        />

      </div>

      {/* COURSES */}
      <div>

        <div className="mb-5 flex items-center justify-between">

          <h2 className="text-2xl font-black text-slate-950">

            Your Courses

          </h2>

          <Link
            to="/student/my-courses"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >

            View All

          </Link>

        </div>

        {/* EMPTY */}
        {courses.length === 0 ? (

          <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-sm">

            <h2 className="text-3xl font-black text-slate-950">

              No Courses Purchased Yet

            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-500">

              Start learning by purchasing a premium course from the home page, dashboard, or courses section.

            </p>

            <Link
              to="/courses"
              className="mt-8 inline-flex rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105"
            >

              Explore Courses

            </Link>

          </div>

        ) : (

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {courses.map(
              (course) => (

                
                <CourseCard
  key={course.id}
  course={course}
  isPurchased={true}
/>

              )
            )}

          </div>

        )}

      </div>

    </div>

  );

}

export default StudentDashboard;