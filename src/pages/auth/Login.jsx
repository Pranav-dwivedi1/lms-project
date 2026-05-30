import LoginForm from "../../components/forms/LoginForm";

function Login() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Login to your LMS</h1>
<p className="mt-2 text-sm text-slate-500">
  Use your registered student account or admin credentials to continue.
</p>        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </section>
  );
}

export default Login;
