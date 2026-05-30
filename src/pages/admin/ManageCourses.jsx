import {
  Edit,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import coursesData from "../../data/courses.json";

function ManageCourses() {
  const [courses, setCourses] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [showModal, setShowModal] = useState(false);

  const [editingCourse, setEditingCourse] =
    useState(null);

  const [formData, setFormData] = useState({
    title: "",
    instructor: "",
    category: "",
    level: "",
    price: "",
    thumbnail: "",
  });

  // LOAD COURSES
 useEffect(() => {
  const loadCourses = async () => {
    try {
      // LOAD LATEST JSON DATA
      setCourses(coursesData);

      // SAVE TO LOCAL STORAGE
      localStorage.setItem(
        "adminCourses",
        JSON.stringify(coursesData)
      );
    } catch (error) {
      console.log(error);
    }
  };

  loadCourses();
}, []);

  // SAVE COURSES
  useEffect(() => {
    localStorage.setItem(
      "adminCourses",
      JSON.stringify(courses)
    );
  }, [courses]);

  // FILTERED COURSES
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        course.instructor
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [courses, search, selectedCategory]);

  // OPEN ADD MODAL
  const openAddModal = () => {
    setEditingCourse(null);

    setFormData({
      title: "",
      instructor: "",
      category: "",
      level: "",
      price: "",
      thumbnail: "",
    });

    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEditModal = (course) => {
    setEditingCourse(course);

    setFormData({
      title: course.title,
      instructor: course.instructor,
      category: course.category,
      level: course.level,
      price: course.price,
      thumbnail: course.thumbnail,
    });

    setShowModal(true);
  };

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE COURSE
  const handleSaveCourse = () => {
    if (
      !formData.title ||
      !formData.instructor
    ) {
      return;
    }

    if (editingCourse) {
      // UPDATE
      const updatedCourses = courses.map(
        (course) =>
          course.id === editingCourse.id
            ? {
                ...course,
                ...formData,
              }
            : course
      );

      setCourses(updatedCourses);
    } else {
      // ADD
      const newCourse = {
        id: Date.now().toString(),
        ...formData,
        rating: 4.5,
        students: 0,
        progress: 0,
      };

      setCourses([newCourse, ...courses]);
    }

    setShowModal(false);
  };

  // DELETE COURSE
  const handleDeleteCourse = (id) => {
    const confirmed = window.confirm(
      "Delete this course?"
    );

    if (!confirmed) return;

    const updatedCourses = courses.filter(
      (course) => course.id !== id
    );

    setCourses(updatedCourses);
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <p className="text-sm uppercase tracking-wider text-indigo-400">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-white">
            Manage Courses
          </h1>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-2xl bg-indigo-500 px-5 py-3 font-semibold text-white transition-all hover:bg-indigo-600"
        >
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {/* FILTERS */}
      <div className="grid gap-4 lg:grid-cols-[1fr_220px]">

        {/* SEARCH */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3">

          <Search className="text-slate-500" />

          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
          />
        </div>

        {/* FILTER */}
        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
          className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none"
        >
          <option>All</option>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Programming</option>
          <option>Design</option>
        </select>
      </div>

      {/* COURSES GRID */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl"
          >

            {/* IMAGE */}
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-52 w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-5 text-white">

              <div className="flex items-start justify-between gap-3">

                <div>
                  <p className="text-sm text-indigo-400">
                    {course.category}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {course.title}
                  </h2>
                </div>

                <span className="rounded-xl bg-slate-800 px-3 py-1 text-sm">
                  {course.level}
                </span>
              </div>

              <p className="mt-3 text-slate-400">
                {course.instructor}
              </p>

              {/* STATS */}
              <div className="mt-5 flex items-center justify-between text-sm text-slate-400">

                <span>
                  ⭐ {course.rating}
                </span>

                <span>
                  👨‍🎓 {course.students}
                </span>

                <span>
                  ₹ {course.price}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="mt-6 flex gap-3">

                <button
                  onClick={() =>
                    openEditModal(course)
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-4 py-3 font-medium transition-all hover:bg-indigo-600"
                >
                  <Edit size={16} />
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDeleteCourse(course.id)
                  }
                  className="flex items-center justify-center rounded-2xl bg-red-500 px-4 py-3 transition-all hover:bg-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

          <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-white">
                {editingCourse
                  ? "Edit Course"
                  : "Add New Course"}
              </h2>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-xl bg-slate-800 p-2 text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* FORM */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <input
                type="text"
                name="title"
                placeholder="Course title"
                value={formData.title}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="instructor"
                placeholder="Instructor name"
                value={formData.instructor}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="level"
                placeholder="Level"
                value={formData.level}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="thumbnail"
                placeholder="Thumbnail URL"
                value={formData.thumbnail}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />
            </div>

            {/* ACTIONS */}
            <div className="mt-8 flex justify-end gap-4">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-2xl bg-slate-700 px-5 py-3 text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveCourse}
                className="rounded-2xl bg-indigo-500 px-6 py-3 font-semibold text-white transition-all hover:bg-indigo-600"
              >
                {editingCourse
                  ? "Update Course"
                  : "Add Course"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageCourses;