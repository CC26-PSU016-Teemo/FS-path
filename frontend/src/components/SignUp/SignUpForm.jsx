import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputFieldSignUp";
import PasswordInput from "./PasswordInputSIgnUp";
import { Trophy } from "lucide-react";
import { Link } from "react-router-dom";

function SignUpForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      console.log("Password mismatch:", formData.password, formData.confirmPassword);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Registration failed");

      // Sukses — redirect atau simpan token
      console.log("Registered!", data);
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      navigate("/onboarding")
    
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 mx-auto border border-gray-400">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <Trophy className="text-white w-5 h-5" />
          </div>

          <h1 className="text-2xl font-bold text-purple-600">
            Teemo
          </h1>
        </div>

        <h2 className="text-3xl font-bold mb-2">
          Create Account
        </h2>

        <p className="text-gray-500">
          Join the community and start competing
        </p>
      </div>

      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        <InputField
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange("fullName")}
        />

        <InputField
          label="Username"
          type="text"
          placeholder="Choose a username"
          value={formData.username}
          onChange={handleChange("username")}
        />

        <InputField
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange("email")}
        />

        <PasswordInput
          label="Password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange("password")}
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange("confirmPassword")}
        />

        <button
          disabled={loading}
          type="submit"
          className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-purple-600 font-medium hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
}

export default SignUpForm;