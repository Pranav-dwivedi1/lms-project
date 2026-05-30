import { BookOpen, LayoutDashboard, UserRound } from "lucide-react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import DashboardShell from "./DashboardShell";

const links = [
  { label: "Dashboard", to: "/student/dashboard", icon: LayoutDashboard },
  { label: "My Courses", to: "/student/my-courses", icon: BookOpen },
  { label: "Profile", to: "/student/profile", icon: UserRound }
];

function StudentLayout() {
  const { user } = useAuth();

  return (
    <DashboardShell links={links} user={user}>
      <Outlet />
    </DashboardShell>
  );
}

export default StudentLayout;
