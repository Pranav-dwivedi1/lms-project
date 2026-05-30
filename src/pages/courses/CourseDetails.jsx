import { BookOpen, Clock, Star, Users } from "lucide-react";

import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import Button from "../../components/ui/Button";

import Loader from "../../components/ui/Loader";

import StatCard from "../../components/ui/StatCard";

import { getCourseById } from "../../services/courseService";

import { formatCurrency } from "../../utils/helpers";

import { handleCoursePayment } from "../../utils/payment";

function CourseDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [course, setCourse] = useState(null);

  const [loading, setLoading] = useState(true);

  const offerPrice = course?.offerPrice ?? course?.price ?? 0;

  const originalPrice = course?.originalPrice ?? offerPrice;

  const discountPercentage =
    originalPrice > offerPrice
      ? Math.round(((originalPrice - offerPrice) / originalPrice) * 100)
      : 0;

  // LOAD COURSE
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const data = await getCourseById(id);

        setCourse(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <Loader label="Loading course" />
      </div>
    );
  }

  // NOT FOUND
  if (!course) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-slate-700">
        Course not found.
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20">
      {/* GLOW */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* LEFT SIDE */}
          <div>
            {/* HERO IMAGE */}
            <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-2xl">
              <div className="relative">
                <img
                  src={course?.thumbnail}
                  alt={course?.title}
                  className="h-[420px] w-full object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                {/* BADGE */}
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                  🚀 Premium Course
                </div>

                {/* COURSE INFO */}
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">
                    {course?.category}
                    {" • "}
                    {course?.level}
                  </p>

                  <h1 className="mt-3 text-4xl font-black leading-tight text-white lg:text-5xl">
                    {course?.title}
                  </h1>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8 lg:p-10">
                <h2 className="text-2xl font-black text-slate-950">
                  Course Overview
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-600">
                  {course?.description}
                </p>

                {/* OUTCOMES */}
                <div className="mt-12">
                  <h3 className="text-2xl font-black text-slate-950">
                    What You’ll Learn
                  </h3>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    {course?.outcomes?.map((outcome) => (
                      <div
                        key={outcome}
                        className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg"
                      >
                        <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">
                          ✓
                        </div>

                        <p className="font-medium leading-7 text-slate-700">
                          {outcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-2xl">
              {/* TOP */}
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
                  Course Price
                </p>

                <div className="mt-6 flex items-center gap-4">
                  {/* ORIGINAL PRICE */}
                  <div className="text-2xl font-bold text-slate-400 line-through">
                    {discountPercentage > 0
                      ? formatCurrency(originalPrice)
                      : ""}
                  </div>

                  {/* OFFER PRICE */}
                  <div className="text-5xl font-black text-white">
                    {formatCurrency(offerPrice)}
                  </div>
                </div>

                {/* OFFER BADGE */}
                {discountPercentage > 0 && (
                  <div className="mt-4 inline-flex items-center rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
                    🔥 Limited Time Offer • {discountPercentage}% OFF
                  </div>
                )}

                <p className="mt-4 leading-7 text-slate-300">
                  Lifetime premium access with projects, learning materials, and
                  guided support.
                </p>
              </div>

              {/* STATS */}
              <div className="space-y-4 p-8">
                <div className="grid gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <StatCard
                      label="Rating"
                      value={course?.rating}
                      icon={Star}
                      tone="amber"
                    />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <StatCard
                      label="Students"
                      value={course?.totalStudents ?? 0}
                      icon={Users}
                      tone="blue"
                    />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <StatCard label="Lessons" value="32" icon={BookOpen} />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <StatCard
                      label="Duration"
                      value={course?.duration}
                      icon={Clock}
                      tone="slate"
                    />
                  </div>
                </div>

                {/* INSTRUCTOR */}
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Instructor
                  </p>

                  <h3 className="mt-3 text-2xl font-black text-slate-950">
                    {course?.instructor}
                  </h3>
                </div>

                {/* BUTTON */}
                <Button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();

                    e.stopPropagation();

                    handleCoursePayment(course);
                  }}
                >
                  Enroll Now
                </Button>

                {/* SMALL TEXT */}
                <p className="text-center text-sm leading-6 text-slate-500">
                  Secure payment powered by Razorpay. Access unlocks instantly
                  after successful payment.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CourseDetails;
