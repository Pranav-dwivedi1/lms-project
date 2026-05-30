import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="animate-page">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
