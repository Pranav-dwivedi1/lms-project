import courses from "../../data/courses.json";

import CourseCard from "../../components/ui/CourseCard";

function Courses() {

  return (

    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-20">

      {/* GLOW */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-16 text-center">

          {/* BADGE */}
          <div className="inline-flex items-center rounded-full border border-indigo-500/20 bg-indigo-500/10 px-5 py-2 text-sm font-semibold text-indigo-300 backdrop-blur">

            🚀 Premium Learning Platform

          </div>

          {/* TITLE */}
          <h1 className="mt-8 text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">

            Explore
            <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">

              {" "}Premium Courses{" "}

            </span>

          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-400">

            Master frontend, backend, full stack, UI/UX, and real-world development skills with industry-focused premium learning experiences.

          </p>

        </div>

        {/* COURSES GRID */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {courses.map((course) => (

            <CourseCard
              key={course.id}
              course={course}
            />

          ))}

        </div>

      </div>

    </section>

  );

}

export default Courses;