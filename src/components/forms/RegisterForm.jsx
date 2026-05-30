import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import Input from "../ui/Input";

function RegisterForm() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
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
      await register({
  ...formData,
  role: "student",
});
navigate("/student/dashboard", { replace: true });
    } catch (registerError) {
      setError(registerError.response?.data?.message || registerError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
      <Input label="Full name" name="name" value={formData.name} onChange={handleChange} required />
      <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required minLength={6} />
      <Button type="submit" className="w-full" loading={loading}>
        Register
      </Button>
      <p className="text-center text-sm text-slate-500">
        Already registered?{" "}
        <Link to="/login" className="font-semibold text-teal-700 hover:text-teal-800">
          Login
        </Link>
      </p>
    </form>
  );
}

export default RegisterForm;
