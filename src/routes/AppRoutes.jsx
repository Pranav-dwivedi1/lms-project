import { Navigate, Route, Routes } from "react-router-dom";

// LAYOUTS
import AdminLayout from "../components/layout/AdminLayout";
import MainLayout from "../components/layout/MainLayout";
import StudentLayout from "../components/layout/StudentLayout";

// HOC
import withAuth from "../hoc/withAuth";

// AUTH PAGES
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// ADMIN PAGES
import AdminDashboard from "../pages/admin/AdminDashboard";
import Analytics from "../pages/admin/Analytics";
import ManageCourses from "../pages/admin/ManageCourses";
import ManageEmployees from "../pages/admin/ManageEmployees";
import ManageStudents from "../pages/admin/ManageStudents";


// PUBLIC PAGES
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";
import CourseDetails from "../pages/courses/CourseDetails";
import Courses from "../pages/courses/Courses";
import Home from "../pages/public/Home";

// STUDENT PAGES
import CourseLearning from "../pages/student/CourseLearning";
import MyCourses from "../pages/student/MyCourses";
import StudentDashboard from "../pages/student/StudentDashboard";
import StudentProfile from "../pages/student/StudentProfile";

// COMMON
import NotFound from "../pages/NotFound";

// PROTECTED ROUTES
const StudentProtected = withAuth(StudentLayout, ["student"]);
const AdminProtected = withAuth(AdminLayout, ["admin"]);

function AppRoutes() {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}
      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/course/:id" element={<CourseDetails />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Route>

      {/* ================= STUDENT ROUTES ================= */}
      <Route path="/student" element={<StudentProtected />}>

        <Route
          path="dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="my-courses"
          element={<MyCourses />}
        />

        <Route
          path="profile"
          element={<StudentProfile />}
        />

        {/* LEARNING PAGE */}
        <Route
          path="learning/:id"
          element={<CourseLearning />}
        />

        {/* DEFAULT REDIRECT */}
        <Route
          index
          element={
            <Navigate
              to="/student/dashboard"
              replace
            />
          }
        />
      </Route>

    

      {/* ================= ADMIN ROUTES ================= */}
      <Route path="/admin" element={<AdminProtected />}>

        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="courses"
          element={<ManageCourses />}
        />

        <Route
          path="students"
          element={<ManageStudents />}
        />

        <Route
          path="employees"
          element={<ManageEmployees />}
        />

        <Route
          path="analytics"
          element={<Analytics />}
        />

        <Route
          index
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />
      </Route>

      {/* ================= 404 ================= */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRoutes;