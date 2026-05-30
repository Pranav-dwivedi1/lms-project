import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleDashboard } from "../../utils/constants";
import Button from "../ui/Button";
import Input from "../ui/Input";

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "student@lms.com",
    password: "student123",
    role: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {

  event.preventDefault();

  setError("");

  setLoading(true);

  try {

    const user =
      await login(formData);

    // SAVE LOGGED IN USER
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(user)
    );

    // NAVIGATE
    navigate(
      roleDashboard[user.role] || "/",
      {
        replace: true,
      }
    );

  } catch (loginError) {

    setError(
      loginError.response?.data
        ?.message ||
      loginError.message
    );

  } finally {

    setLoading(false);

  }

};

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
      <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Login as</span>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
        >
          <option value="">Auto detect role</option>
          <option value="guest">Guest</option>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <Button type="submit" className="w-full" loading={loading}>
        Login
      </Button>
      <p className="text-center text-sm text-slate-500">
        New here?{" "}
        <Link to="/register" className="font-semibold text-teal-700 hover:text-teal-800">
          Create a guest account
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
