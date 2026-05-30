import { Link } from "react-router-dom";
import { APP_NAME } from "../../utils/constants";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-slate-950">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-white">CN</span>
            {APP_NAME}
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            A beginner-friendly LMS frontend built with React, Tailwind, routes, reusable components, and localStorage authentication.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">Explore</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <Link to="/courses">Courses</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">Demo logins</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <span>student@lms.com / student123</span>
            <span>guest@lms.com / guest123</span>
            <span>admin@lms.com / admin123</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
