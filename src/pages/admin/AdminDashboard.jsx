import {
  BarChart3,
  BookOpen,
  GraduationCap,
  IndianRupee,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import { useNavigate } from "react-router-dom";
import { getAdminDashboard } from "../../services/adminService";

function AdminDashboard() {
const navigate = useNavigate();
  const [dashboard, setDashboard] = useState({
  totalCourses: 0,
  totalStudents: 0,
  totalEmployees: 0,
  totalEnrollments: 0,
  revenue: 0,

  revenueData: [],
  activities: [],
  popularCourses: [],
});

// ADD THIS
const [userName, setUserName] =
  useState("");

  useEffect(() => {

const storedUser =
  JSON.parse(
    localStorage.getItem(
      "loggedInUser"
    )
  );

if (storedUser) {

  setUserName(
    storedUser.fullName ||
    storedUser.name ||
    storedUser.email
  );

}

    const loadDashboard = async () => {
      try {

        const data = await getAdminDashboard();

        setDashboard({
          totalCourses: data.totalCourses || 0,
          totalStudents: data.totalStudents || 0,
          totalEmployees: data.totalEmployees || 0,
          totalEnrollments: data.totalEnrollments || 0,
          revenue: data.revenue || 0,

          revenueData: data.revenueData || [],
          activities: data.activities || [],
          popularCourses: data.popularCourses || [],
        });

      } catch (error) {
        console.log(error);
      }
    };

    loadDashboard();

  }, []);

  return (
    <div className="space-y-8">
<div className="mb-6">

  <p className="text-lg text-slate-400">
    Welcome Back 👋
  </p>

  <h1 className="text-4xl font-bold text-white">

    {userName || "Admin"}

  </h1>

</div>
      {/* HEADER */}
      <PageHeader
        eyebrow="Admin Dashboard"
        title="LMS Analytics Overview"
        description="Monitor courses, students, revenue, and platform growth from a centralized admin workspace."
      />

      {/* TOP CARDS */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Courses"
          value={dashboard.totalCourses}
          icon={BookOpen}
        />

        <StatCard
          label="Students"
          value={dashboard.totalStudents}
          icon={Users}
          tone="blue"
        />

        <StatCard
          label="Employees"
          value={dashboard.totalEmployees}
          icon={GraduationCap}
          tone="amber"
        />

        <StatCard
          label="Revenue"
          value={`₹ ${dashboard.revenue}`}
          icon={IndianRupee}
          tone="rose"
        />

      </div>

      {/* QUICK ACTIONS */}
    {/* QUICK ACTIONS */}
<div className="grid gap-5 md:grid-cols-3">

  {/* ADD COURSE */}
  <button
    onClick={() => navigate("/admin/courses")}
    className="flex cursor-pointer items-center justify-between rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white transition-all hover:scale-[1.02] hover:border-indigo-500"
  >

    <div>

      <p className="text-slate-400">
        Add New Course
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Create Course
      </h2>

    </div>

    <Plus className="text-indigo-400" />

  </button>

  {/* STUDENTS */}
  <button
    onClick={() => navigate("/admin/students")}
    className="flex cursor-pointer items-center justify-between rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white transition-all hover:scale-[1.02] hover:border-cyan-500"
  >

    <div>

      <p className="text-slate-400">
        Manage Students
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Student Panel
      </h2>

    </div>

    <Users className="text-cyan-400" />

  </button>

  {/* ANALYTICS */}
  <button
    onClick={() => navigate("/admin/analytics")}
    className="flex cursor-pointer items-center justify-between rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white transition-all hover:scale-[1.02] hover:border-green-500"
  >

    <div>

      <p className="text-slate-400">
        Analytics Reports
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        View Insights
      </h2>

    </div>

    <TrendingUp className="text-green-400" />

  </button>

</div>

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">

        {/* REVENUE CHART */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Revenue Analytics
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                Platform Revenue
              </h2>
            </div>

            <BarChart3 className="text-indigo-400" />

          </div>

          <div className="mt-8 h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={dashboard.revenueData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                />

                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Bar
                  dataKey="revenue"
                  fill="#6366f1"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">

          {/* RECENT ACTIVITY */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

            <h2 className="text-2xl font-bold text-white">
              Recent Activity
            </h2>

            <div className="mt-5 space-y-4">

              {dashboard.activities.length > 0 ? (
                dashboard.activities.map((activity, index) => (
                  <div
                    key={activity.id || index}
                    className="rounded-2xl bg-slate-800 p-4"
                  >
                    <p className="text-sm text-slate-300">
                      {activity.text}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-slate-400">
                  No recent activity found
                </p>
              )}

            </div>

          </div>

          {/* POPULAR COURSES */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

            <h2 className="text-2xl font-bold text-white">
              Popular Courses
            </h2>

            <div className="mt-5 space-y-4">

              {dashboard.popularCourses.length > 0 ? (
                dashboard.popularCourses.map((course, index) => (
                  <div
                    key={course.id || index}
                    className="flex items-center justify-between rounded-2xl bg-slate-800 p-4"
                  >

                    <div>

                      <h3 className="font-semibold text-white">
                        {course.title}
                      </h3>

                      <p className="text-sm text-slate-400">
                        {course.students} students
                      </p>

                    </div>

                    <div className="rounded-xl bg-indigo-500/20 px-3 py-1 text-sm text-indigo-400">
                      Popular
                    </div>

                  </div>
                ))
              ) : (
                <p className="text-slate-400">
                  No popular courses found
                </p>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* ENROLLMENT OVERVIEW */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-indigo-500 to-cyan-500 p-8 text-white shadow-2xl">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="uppercase tracking-wider text-white/70">
              Enrollment Overview
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              {dashboard.totalEnrollments} Active Enrollments
            </h2>

            <p className="mt-3 max-w-2xl text-white/80">
              Your LMS platform is growing steadily with increasing student enrollments and strong course engagement.
            </p>

          </div>

         <button
  onClick={() => navigate("/admin/analytics")}
  className="rounded-2xl bg-white px-6 py-4 font-semibold text-slate-900 transition-all hover:scale-105"
>
            View Detailed Analytics
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;