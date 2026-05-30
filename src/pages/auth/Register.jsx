import RegisterForm from "../../components/forms/RegisterForm";

function Register() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Create account</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
  Create Student Account
</h1>

<p className="mt-2 text-sm text-slate-500">
  Register to access premium courses, learning progress, and certificates.
</p>
        <div className="mt-6">
          <RegisterForm />
        </div>
      </div>
    </section>
  );
}

export default Register;
