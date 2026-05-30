import {
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import PageHeader from "../../components/ui/PageHeader";

function About() {

  const features = [

    {
      title:
        "Beginner Friendly",

      description:
        "Structured learning paths designed for students starting from zero experience.",

      icon:
        GraduationCap,
    },

    {
      title:
        "Role Based LMS",

      description:
        "Separate dashboards and permissions for students and administrators.",

      icon:
        Users,
    },

    {
      title:
        "Backend Ready",

      description:
        "Architecture designed to easily integrate with real APIs and databases later.",

      icon:
        ShieldCheck,
    },

  ];

  return (

    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

      {/* HERO */}
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-8 py-20 shadow-2xl lg:px-16">

  {/* BACKGROUND GLOW */}
  <div className="absolute -top-24 left-0 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />

  <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

  {/* GRID */}
  <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_420px] lg:items-center">

    {/* LEFT CONTENT */}
    <div>

      <p className="inline-flex items-center rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm font-semibold text-teal-300 backdrop-blur">

        🚀 Modern LMS Platform

      </p>

      <h1 className="mt-6 text-5xl font-black leading-tight text-white lg:text-6xl">

        Learn Skills
        <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">

          {" "}Faster{" "}

        </span>

        With Premium Courses

      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">

        A scalable learning management platform built with modern React architecture, role-based dashboards, premium UI, and real-world frontend practices.

      </p>

      {/* BUTTONS */}
      <div className="mt-10 flex flex-wrap gap-4">

        <Link
          to="/courses"
          className="rounded-2xl bg-teal-500 px-8 py-4 font-semibold text-white shadow-lg shadow-teal-500/30 transition-all duration-300 hover:scale-105 hover:bg-teal-400"
        >

          Explore Courses

        </Link>

        <Link
          to="/register"
          className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white/10"
        >

          Get Started

        </Link>

      </div>

    </div>

    {/* RIGHT CARDS */}
    <div className="grid gap-5">

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500/20">

            <BookOpen
              size={30}
              className="text-teal-300"
            />

          </div>

          <div>

            <h2 className="text-4xl font-black text-white">

              50+

            </h2>

            <p className="mt-1 text-slate-300">

              Premium Courses

            </p>

          </div>

        </div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20">

            <Users
              size={30}
              className="text-indigo-300"
            />

          </div>

          <div>

            <h2 className="text-4xl font-black text-white">

              1K+

            </h2>

            <p className="mt-1 text-slate-300">

              Active Students

            </p>

          </div>

        </div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/20">

            <Sparkles
              size={30}
              className="text-amber-300"
            />

          </div>

          <div>

            <h2 className="text-4xl font-black text-white">

              100%

            </h2>

            <p className="mt-1 text-slate-300">

              Skill Focused

            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>
      {/* FEATURES */}
      <div className="mt-16">

        <div className="mb-10 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">

            Why Choose Us

          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-950">

            Designed For Modern Learning

          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">

            Everything is crafted with scalability, clean UI, and a smooth learning experience in mind.

          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {features.map((feature) => {

            const Icon =
              feature.icon;

            return (

              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 transition-all group-hover:bg-teal-600">

                  <Icon
                    size={30}
                    className="text-teal-700 group-hover:text-white"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-950">

                  {feature.title}

                </h3>

                <p className="mt-4 leading-7 text-slate-600">

                  {feature.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

      {/* CTA */}
      <div className="mt-20 overflow-hidden rounded-[32px] bg-gradient-to-r from-teal-600 to-indigo-600 p-10 text-center shadow-2xl">

        <h2 className="text-4xl font-bold text-white">

          Start Your Learning Journey Today

        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">

          Explore premium courses, improve your skills, and grow with a powerful modern LMS experience.

        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

          <Link
            to="/courses"
            className="rounded-2xl bg-white px-8 py-4 font-semibold text-slate-900 transition-all hover:scale-105"
          >

            Explore Courses

          </Link>

          <Link
            to="/register"
            className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition-all hover:scale-105"
          >

            Create Account

          </Link>

        </div>

      </div>

    </section>

  );

}

export default About;