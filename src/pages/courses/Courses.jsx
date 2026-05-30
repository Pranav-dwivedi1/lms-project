import { BookOpen, Search, Sparkles } from "lucide-react";

import { useEffect, useState } from "react";

import CourseCard from "../../components/ui/CourseCard";

import Loader from "../../components/ui/Loader";

import { getAllCourses } from "../../services/courseService";

import { useAuth } from "../../context/AuthContext";

function Courses() {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [purchasedCourseIds, setPurchasedCourseIds] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setCourses(await getAllCourses());
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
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

  const filteredCourses = courses.filter((course) => {

  const matchesSearch =

    course.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    course.instructor
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    course.category
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesCategory =

    category === "All" ||
    course.category === category;

  const matchesLevel =

    level === "All" ||
    course.level === level;

  return (
    matchesSearch &&
    matchesCategory &&
    matchesLevel
  );

});

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20">
      {/* GLOW */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HERO */}
     {/* HERO */}
<div className="overflow-hidden rounded-[40px] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-12 shadow-2xl sm:px-10 lg:px-16 lg:py-16">

  <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-center">

    {/* LEFT */}
    <div>

      <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm font-semibold text-teal-300">
        <Sparkles size={16} />
        Premium Learning Platform
      </div>

      <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
        Explore Modern
        <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
          {" "}Tech Courses
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
        Master frontend, backend, UI/UX, and real-world development skills with premium project-based learning experiences.
      </p>

      {/* SEARCH + FILTERS */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <div className="md:col-span-2">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white placeholder:text-slate-400 backdrop-blur outline-none focus:border-teal-400"
          />
        </div>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white backdrop-blur outline-none"
        >
          <option className="text-black">All</option>
          <option className="text-black">Frontend</option>
          <option className="text-black">Backend</option>
          <option className="text-black">Programming</option>
          <option className="text-black">Design</option>
        </select>

        <select
          value={level}
          onChange={(e) =>
            setLevel(e.target.value)
          }
          className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white backdrop-blur outline-none"
        >
          <option className="text-black">All</option>
          <option className="text-black">Beginner</option>
          <option className="text-black">Intermediate</option>
          <option className="text-black">Advanced</option>
        </select>

      </div>

    </div>

    {/* RIGHT */}
    <div className="grid gap-5">

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <BookOpen size={36} className="text-teal-300" />

        <h2 className="mt-5 text-4xl font-black text-white">
          {filteredCourses.length}+
        </h2>

        <p className="mt-2 text-slate-300">
          Courses Found
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-4xl font-black text-white">
          4.2K+
        </h2>

        <p className="mt-2 text-slate-300">
          Active Learners
        </p>
      </div>

    </div>

  </div>

</div>

        {/* COURSES */}
        <div className="mt-16">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader label="Loading premium courses..." />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="transition-all duration-300 hover:-translate-y-2"
                >
                  <CourseCard
                    course={course}
                    locked={course.offerPrice > 1500}
                    isPurchased={purchasedCourseIds.includes(course.id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Courses;
