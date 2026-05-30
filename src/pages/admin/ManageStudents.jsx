import {
  Pencil,
  Search,
  Trash2,
  Users,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import PageHeader from "../../components/ui/PageHeader";

import { getStudents } from "../../services/studentService";

function ManageStudents() {

  const [students, setStudents] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [editingStudent,
    setEditingStudent] =
    useState(null);

  // LOAD STUDENTS
  useEffect(() => {

    const loadStudents = async () => {

      try {

        const localStudents =
          JSON.parse(
            localStorage.getItem(
              "students"
            )
          );

        if (
          localStudents &&
          localStudents.length > 0
        ) {

          setStudents(localStudents);

        } else {

          const data =
            await getStudents();

          setStudents(data);

          localStorage.setItem(
            "students",
            JSON.stringify(data)
          );

        }

      } catch (error) {
        console.log(error);
      }
    };

    loadStudents();

  }, []);

  // SAVE STUDENTS
  useEffect(() => {

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

  }, [students]);

  // DELETE STUDENT
  const handleDeleteStudent = (
    id
  ) => {

    const confirmed =
      window.confirm(
        "Delete this student?"
      );

    if (!confirmed) return;

    const updatedStudents =
      students.filter(
        (student) =>
          student.id !== id
      );

    setStudents(updatedStudents);
  };

  // EDIT STUDENT
  const handleEditStudent = (
    student
  ) => {
    setEditingStudent(student);
  };

  // UPDATE STUDENT
  const handleUpdateStudent = () => {

    const updatedStudents =
      students.map((student) =>
        student.id ===
        editingStudent.id
          ? editingStudent
          : student
      );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(
        updatedStudents
      )
    );

    setEditingStudent(null);
  };

  // FILTER STUDENTS
  const filteredStudents =
    useMemo(() => {

      return students.filter(
        (student) => {

          return (
            student.fullName
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||

            student.email
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
          );
        }
      );

    }, [students, search]);

  // STATS
  const totalStudents =
    students.length;

  const activeStudents =
    students.filter(
      (student) =>
        student.progress > 0
    ).length;

  const completionRate =
    students.length > 0
      ? Math.round(
          students.reduce(
            (total, student) =>
              total +
              (student.progress || 0),
            0
          ) / students.length
        )
      : 0;

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <PageHeader
        eyebrow="Students"
        title="Manage Students"
        description="View, track, and manage enrolled students and their learning activity."
      />

      {/* TOP STATS */}
      <div className="grid gap-5 md:grid-cols-3">

        {/* TOTAL */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-slate-400">
                Total Students
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {totalStudents}
              </h2>

            </div>

            <Users className="text-indigo-400" />

          </div>

        </div>

        {/* ACTIVE */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-slate-400">
                Active Students
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {activeStudents}
              </h2>

            </div>

            <Users className="text-green-400" />

          </div>

        </div>

        {/* COMPLETION */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-slate-400">
                Completion Rate
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {completionRate}%
              </h2>

            </div>

            <Users className="text-cyan-400" />

          </div>

        </div>

      </div>

      {/* SEARCH */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3">

        <Search className="text-slate-500" />

        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
        />

      </div>

      {/* STUDENTS LIST */}
      <div className="grid gap-5">

        {filteredStudents.map(
          (student) => (

            <div
              key={student.id}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl transition-all hover:border-indigo-500"
            >

              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                {/* LEFT */}
                <div className="flex items-center gap-5">

                  {/* AVATAR */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500 text-2xl font-bold text-white">

                    {student.fullName?.charAt(0)}

                  </div>

                  {/* INFO */}
                  <div>

                    <div className="flex items-center gap-3">

                      <h2 className="text-2xl font-bold text-white">

                        {student.fullName}

                      </h2>

                      <span
                        className={`rounded-xl px-3 py-1 text-xs font-medium ${
                          student.progress > 0
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {student.progress > 0
                          ? "Active"
                          : "Inactive"}
                      </span>

                    </div>

                    <p className="mt-2 text-slate-400">
                      {student.email}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">

                      Phone:
                      {" "}
                      {student.phone ||
                        "Not added"}

                    </p>

                  </div>

                </div>

                {/* RIGHT */}
                <div className="flex flex-col gap-4 lg:items-end">

                  {/* COURSES */}
                  <div className="text-right">

                    <p className="text-sm text-slate-500">
                      Enrolled Courses
                    </p>

                    <h3 className="text-xl font-bold text-white">

                      {student
                        .enrolledCourses
                        ?.length || 0}

                    </h3>

                  </div>

                  {/* PROGRESS */}
                  <div className="w-56">

                    <div className="mb-2 flex items-center justify-between">

                      <p className="text-sm text-slate-400">
                        Progress
                      </p>

                      <p className="text-sm font-semibold text-indigo-400">

                        {student.progress}%

                      </p>

                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                        style={{
                          width: `${student.progress}%`,
                        }}
                      />

                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-3">

                    {/* EDIT */}
                    <button
                      onClick={() =>
                        handleEditStudent(
                          student
                        )
                      }
                      className="flex items-center gap-2 rounded-2xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-indigo-600"
                    >

                      <Pencil size={16} />

                      Edit

                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        handleDeleteStudent(
                          student.id
                        )
                      }
                      className="flex items-center gap-2 rounded-2xl bg-red-500 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-red-600"
                    >

                      <Trash2 size={16} />

                      Delete

                    </button>

                  </div>

                </div>

              </div>

            </div>

          )
        )}

        {/* EMPTY */}
        {filteredStudents.length ===
          0 && (

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center">

            <h2 className="text-3xl font-bold text-white">
              No Students Found
            </h2>

            <p className="mt-3 text-slate-400">
              Try searching with another
              name or email.
            </p>

          </div>

        )}

      </div>

      {/* EDIT MODAL */}
      {editingStudent && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">

          <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

            <h2 className="mb-6 text-3xl font-bold text-white">
              Edit Student
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              {/* NAME */}
              <input
                type="text"
                value={
                  editingStudent.fullName
                }
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    fullName:
                      e.target.value,
                  })
                }
                placeholder="Student Name"
                className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
              />

              {/* EMAIL */}
              <input
                type="email"
                value={editingStudent.email}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    email:
                      e.target.value,
                  })
                }
                placeholder="Student Email"
                className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
              />

              {/* PHONE */}
              <input
                type="text"
                value={
                  editingStudent.phone ||
                  ""
                }
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    phone:
                      e.target.value,
                  })
                }
                placeholder="Phone Number"
                className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
              />

              {/* PROGRESS */}
              <input
                type="number"
                value={
                  editingStudent.progress
                }
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    progress: Number(
                      e.target.value
                    ),
                  })
                }
                placeholder="Progress"
                className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
              />

            </div>

            {/* BUTTONS */}
            <div className="mt-8 flex gap-4">

              <button
                onClick={
                  handleUpdateStudent
                }
                className="rounded-2xl bg-green-500 px-6 py-3 font-semibold text-white transition-all hover:scale-105"
              >
                Update Student
              </button>

              <button
                onClick={() =>
                  setEditingStudent(
                    null
                  )
                }
                className="rounded-2xl bg-slate-700 px-6 py-3 font-semibold text-white transition-all hover:scale-105"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ManageStudents;