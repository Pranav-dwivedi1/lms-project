import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-slate-50 px-4 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">404</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you opened does not exist in this LMS frontend.</p>
        <Link to="/">
          <Button className="mt-6">Back home</Button>
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
