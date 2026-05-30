import {
  BookOpen,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import PageHeader from "../../components/ui/PageHeader";

function StudentProfile() {

  const [student, setStudent] =
    useState(null);

  useEffect(() => {

    const loggedInUser =
      JSON.parse(
        localStorage.getItem(
          "loggedInUser"
        )
      );

    const students =
      JSON.parse(
        localStorage.getItem(
          "students"
        )
      ) || [];

    const currentStudent =
      students.find(
        (item) =>
          item.email ===
          loggedInUser?.email
      );

    setStudent(
      currentStudent ||
      loggedInUser
    );

  }, []);

  // LOADING
  if (!student) {

    return (
      <div className="p-10 text-center text-white">
        Loading Profile...
      </div>
    );

  }

  // OVERALL PROGRESS
  const overallProgress =

    student?.enrolledCourses?.length

      ? Math.round(

          student.enrolledCourses.reduce(
            (total, course) =>
              total +
              (course.progress || 0),
            0
          ) /

          student.enrolledCourses.length

        )

      : 0;

  return (

    <div className="space-y-8">

      <PageHeader
        eyebrow="Student Profile"
        title="My Profile"
        description="View and manage your LMS profile information."
      />

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">

        {/* TOP */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center">

          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-4xl font-bold text-white shadow-xl">

            {student.fullName
              ?.charAt(0)
              ?.toUpperCase() ||

              student.name
                ?.charAt(0)
                ?.toUpperCase() ||

              "S"}

          </div>

          <div>

            <h2 className="text-4xl font-bold text-white">

              {student.fullName ||
                student.name}

            </h2>

            <p className="mt-2 text-lg capitalize text-slate-400">

              {student.role ||
                "Student"} account

            </p>

            <div className="mt-4 flex flex-wrap gap-3">

              <span className="rounded-2xl bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-400">

                Progress: {overallProgress}%

              </span>

              <span className="rounded-2xl bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-400">

                Courses:{" "}

                {student.enrolledCourses
                  ?.length || 0}

              </span>

            </div>

          </div>

        </div>

        {/* INFO GRID */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

          <Info
            icon={UserRound}
            label="Full Name"
            value={
              student.fullName ||
              student.name
            }
          />

          <Info
            icon={Mail}
            label="Email Address"
            value={student.email}
          />

          <Info
            icon={Phone}
            label="Phone Number"
            value={
              student.phone ||
              "Not added"
            }
          />

          <Info
            icon={BookOpen}
            label="Enrolled Courses"
            value={
              student.enrolledCourses
                ?.length || 0
            }
          />

        </div>

        {/* PROGRESS */}
        <div className="mt-10">

          <div className="mb-3 flex items-center justify-between">

            <p className="text-lg font-semibold text-white">

              Learning Progress

            </p>

            <p className="font-bold text-indigo-400">

              {overallProgress}%

            </p>

          </div>

          <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
              style={{
                width: `${overallProgress}%`,
              }}
            />

          </div>

        </div>

      </div>

    </div>

  );

}

// INFO CARD
function Info({
  icon: Icon,
  label,
  value,
}) {

  return (

    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 transition-all hover:border-indigo-500">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">

        <Icon size={22} />

      </div>

      <p className="mt-4 text-sm text-slate-400">

        {label}

      </p>

      <p className="mt-2 break-all text-lg font-semibold text-white">

        {value}

      </p>

    </div>

  );

}

export default StudentProfile;