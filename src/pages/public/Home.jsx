import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../../components/ui/CourseCard";
import StatCard from "../../components/ui/StatCard";
import { getFeaturedCourses } from "../../services/courseService";
import { useAuth } from "../../context/AuthContext";

function Home() {
  const { user } = useAuth();
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [purchasedCourseIds, setPurchasedCourseIds] = useState([]);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setFeaturedCourses(await getFeaturedCourses());
      } catch (error) {
        console.log(error);
      }
    };

    loadCourses();
  }, []);

  // LOAD PURCHASED COURSES
  useEffect(() => {
    if (!user) return;

    const students = JSON.parse(localStorage.getItem("students")) || [];
    const currentStudent = students.find((item) => item.email === user.email);
    const enrolledIds =
      currentStudent?.enrolledCourses?.map((course) => course.id) || [];
    setPurchasedCourseIds(enrolledIds);
  }, [user]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
        {/* GLOW EFFECTS */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          {/* LEFT CONTENT */}
          <div>
            {/* BADGE */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm font-semibold text-teal-300 backdrop-blur">
              <Sparkles size={16} />
              Learn Faster With Premium Courses
            </div>

            {/* TITLE */}
            <h1 className="mt-8 text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
              Build Your
              <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                {" "}
                Future{" "}
              </span>
              With Modern Learning
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              CodeNest LMS helps students master frontend, backend, and
              real-world development skills through premium courses, role-based
              dashboards, and modern learning experiences.
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-2xl bg-teal-500 px-8 py-4 font-semibold text-white shadow-lg shadow-teal-500/30 transition-all duration-300 hover:scale-105 hover:bg-teal-400"
              >
                Browse Courses
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white/10"
              >
                Try Dashboard
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <div>
                <h2 className="text-4xl font-black text-white">50+</h2>

                <p className="mt-2 text-slate-400">Premium Courses</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-white">4.2K</h2>

                <p className="mt-2 text-slate-400">Active Learners</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-white">18+</h2>

                <p className="mt-2 text-slate-400">Expert Mentors</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">
            {/* MAIN IMAGE CARD */}
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                alt="Students learning"
                className="h-[520px] w-full object-cover"
              />
            </div>

            {/* FLOATING CARD 1 */}
            <div className="absolute -left-10 top-10 rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/20">
                  <BookOpen size={28} className="text-teal-300" />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white">24+</h3>

                  <p className="text-sm text-slate-300">New Courses</p>
                </div>
              </div>
            </div>

            {/* FLOATING CARD 2 */}
            <div className="absolute -bottom-10 right-0 rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/20">
                  <Users size={28} className="text-indigo-300" />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white">1K+</h3>

                  <p className="text-sm text-slate-300">Active Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-24">
        {/* BACKGROUND GLOW */}
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* HEADER */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              {/* BADGE */}
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
                🔥 Featured Courses
              </div>

              {/* TITLE */}
              <h2 className="mt-6 max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
                Start Learning
                <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
                  {" "}
                  Practical Skills{" "}
                </span>
                That Matter
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Explore premium frontend, backend, and development courses
                carefully designed for modern learners and real-world projects.
              </p>
            </div>

            {/* BUTTON */}
            <div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-slate-800"
              >
                View All Courses
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* COURSES */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="transition-all duration-300 hover:-translate-y-2"
              >
                <CourseCard
                  course={course}
                  isPurchased={purchasedCourseIds.includes(course.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-slate-950 py-24">
        {/* GLOW */}
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* HEADER */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-teal-300 backdrop-blur">
              🚀 Learning Categories
            </div>

            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl">
              Explore Skills
              <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                {" "}
                By Category{" "}
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Learn modern technologies with structured learning paths, hands-on
              projects, and real-world development practices.
            </p>
          </div>

          {/* CARDS */}
          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Frontend",
                icon: "🎨",
                description:
                  "Master React, Tailwind CSS, animations, responsive design, and modern UI development.",
                gradient: "from-teal-500 to-cyan-500",
              },

              {
                title: "Backend",
                icon: "⚡",
                description:
                  "Build scalable APIs using Node.js, Express, MongoDB, authentication, and databases.",
                gradient: "from-indigo-500 to-purple-500",
              },

              {
                title: "Design",
                icon: "✨",
                description:
                  "Learn modern UI/UX principles, Figma workflows, color systems, and product design.",
                gradient: "from-pink-500 to-rose-500",
              },
            ].map((category) => (
              <div
                key={category.title}
                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
              >
                {/* GRADIENT */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-10`}
                />

                {/* ICON */}
                <div className="relative z-10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-4xl backdrop-blur">
                    {category.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-8 text-3xl font-black text-white">
                    {category.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-5 leading-8 text-slate-400">
                    {category.description}
                  </p>

                  {/* BUTTON */}
                  <button
                    className={`mt-8 rounded-2xl bg-gradient-to-r ${category.gradient} px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105`}
                  >
                    Explore Category
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      //Testimonial section
      <section className="relative overflow-hidden bg-white py-24">
        {/* BACKGROUND GLOW */}
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* HEADER */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
              ⭐ Student Testimonials
            </div>

            <h2 className="mt-6 text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
              What Our
              <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
                {" "}
                Students{" "}
              </span>
              Say About Us
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Thousands of students are improving their skills and building
              real-world projects with our premium learning platform.
            </p>
          </div>

          {/* TESTIMONIALS */}
          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                name: "Rahul Sharma",
                role: "Frontend Developer",
                image: "https://randomuser.me/api/portraits/men/32.jpg",
                review:
                  "The courses are incredibly practical and beginner friendly. I built my first React project confidently after learning here.",
              },

              {
                name: "Priya Verma",
                role: "UI/UX Designer",
                image: "https://randomuser.me/api/portraits/women/44.jpg",
                review:
                  "Amazing UI design lessons and modern project structure. The platform feels premium and easy to learn from.",
              },

              {
                name: "Aman Gupta",
                role: "Full Stack Student",
                image: "https://randomuser.me/api/portraits/men/51.jpg",
                review:
                  "This LMS helped me understand real frontend architecture, authentication, dashboards, and payment integration.",
              },
            ].map((student, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* HOVER GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-indigo-500/0 opacity-0 transition-all duration-500 group-hover:from-teal-500/5 group-hover:to-indigo-500/5 group-hover:opacity-100" />

                {/* QUOTE */}
                <div className="relative z-10">
                  <div className="text-6xl font-black leading-none text-teal-100">
                    “
                  </div>

                  {/* REVIEW */}
                  <p className="mt-4 leading-8 text-slate-600">
                    {student.review}
                  </p>

                  {/* USER */}
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      src={student.image}
                      alt={student.name}
                      className="h-16 w-16 rounded-2xl object-cover"
                    />

                    <div>
                      <h3 className="text-xl font-bold text-slate-950">
                        {student.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {student.role}
                      </p>
                    </div>
                  </div>

                  {/* STARS */}
                  <div className="mt-6 flex gap-1 text-amber-400">
                    ⭐ ⭐ ⭐ ⭐ ⭐
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*CTA SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 py-28">
        {/* GLOW */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* CTA CARD */}
          <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl lg:p-16">
            <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-center">
              {/* LEFT */}
              <div>
                {/* BADGE */}
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm font-semibold text-teal-300">
                  🚀 Start Learning Today
                </div>

                {/* TITLE */}
                <h2 className="mt-8 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                  Unlock Your
                  <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                    {" "}
                    Tech Career{" "}
                  </span>
                  With Premium Courses
                </h2>

                {/* DESCRIPTION */}
                <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                  Join thousands of learners mastering frontend, backend, and
                  real-world development skills with guided premium learning
                  experiences.
                </p>

                {/* BUTTONS */}
                <div className="mt-10 flex flex-wrap gap-5">
                  <Link
                    to="/register"
                    className="rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-500 px-8 py-4 font-semibold text-white shadow-xl shadow-teal-500/20 transition-all duration-300 hover:scale-105"
                  >
                    Create Free Account
                  </Link>

                  <Link
                    to="/courses"
                    className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white/10"
                  >
                    Explore Courses
                  </Link>
                </div>
              </div>

              {/* RIGHT */}
              <div className="grid gap-5">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <h3 className="text-4xl font-black text-white">50+</h3>

                  <p className="mt-2 text-slate-300">Premium Courses</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <h3 className="text-4xl font-black text-white">4.2K+</h3>

                  <p className="mt-2 text-slate-300">Active Students</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <h3 className="text-4xl font-black text-white">24/7</h3>

                  <p className="mt-2 text-slate-300">Learning Access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
