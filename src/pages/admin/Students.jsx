import { useEffect, useState } from "react";

function Students() {

  const [students, setStudents] = useState([]);

  const [editingStudent, setEditingStudent] =
    useState(null);

  useEffect(() => {

    const storedStudents =
      JSON.parse(
        localStorage.getItem("students")
      ) || [];

    setStudents(storedStudents);

  }, []);

  // DELETE STUDENT
  const handleDelete = (id) => {

    const filteredStudents =
      students.filter(
        (student) => student.id !== id
      );

    setStudents(filteredStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(filteredStudents)
    );
  };

  // EDIT STUDENT
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // UPDATE STUDENT
  const handleUpdateStudent = () => {

    const updatedStudents =
      students.map((student) =>
        student.id === editingStudent.id
          ? editingStudent
          : student
      );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setEditingStudent(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Manage Students
        </h1>

        <p className="mt-2 text-slate-400">
          Edit and manage all LMS students
        </p>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900">

        <table className="w-full">

          <thead className="border-b border-slate-800">

            <tr className="text-left">

              <th className="p-5">
                Name
              </th>

              <th className="p-5">
                Email
              </th>

              <th className="p-5">
                Progress
              </th>

              <th className="p-5">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {students.length > 0 ? (
              students.map((student) => (

                <tr
                  key={student.id}
                  className="border-b border-slate-800"
                >

                  <td className="p-5">
                    {student.name}
                  </td>

                  <td className="p-5">
                    {student.email}
                  </td>

                  <td className="p-5">
                    {student.progress || 0}%
                  </td>

                  <td className="flex gap-3 p-5">

                    {/* EDIT */}
                    <button
                      onClick={() =>
                        handleEdit(student)
                      }
                      className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold transition-all hover:scale-105"
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        handleDelete(student.id)
                      }
                      className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold transition-all hover:scale-105"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))
            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="p-8 text-center text-slate-400"
                >
                  No students found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* EDIT FORM */}
      {editingStudent && (

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">

          <h2 className="mb-6 text-3xl font-bold">
            Edit Student
          </h2>

          <div className="grid gap-5 md:grid-cols-2">

            {/* NAME */}
            <input
              type="text"
              value={editingStudent.name}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  name: e.target.value,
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
                  email: e.target.value,
                })
              }
              placeholder="Student Email"
              className="rounded-2xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
            />

            {/* PROGRESS */}
            <input
              type="number"
              value={editingStudent.progress}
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
          <div className="mt-6 flex gap-4">

            <button
              onClick={handleUpdateStudent}
              className="rounded-2xl bg-green-500 px-6 py-3 font-semibold transition-all hover:scale-105"
            >
              Update Student
            </button>

            <button
              onClick={() =>
                setEditingStudent(null)
              }
              className="rounded-2xl bg-slate-700 px-6 py-3 font-semibold transition-all hover:scale-105"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Students;