import { BarChart3, BookOpen, LayoutDashboard, Users, UserCog } from "lucide-react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import DashboardShell from "./DashboardShell";

const links = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Courses", to: "/admin/courses", icon: BookOpen },
  { label: "Students", to: "/admin/students", icon: Users },
  { label: "Employees", to: "/admin/employees", icon: UserCog },
  { label: "Analytics", to: "/admin/analytics", icon: BarChart3 }
];

function AdminLayout() {
  const { user } = useAuth();

  return (
    <DashboardShell links={links} user={user}>
      <Outlet />
    </DashboardShell>
  );
}

export default AdminLayout;
