import InputField from "./InputField";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { useAuth } from "../context/UseAuth";

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dataUser, setDataUser] = useState(null);


  const handleSubmit = async (e) => {

    e.preventDefault();
    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      setDataUser(data);
      console.log(data);

      // kalau login gagal
      if (!response.ok) {
        // alert(data.message || "Login failed");
        return;
      }

      // simpan token
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));


      // simpan user ke auth context
      login(data.user);

      requestAnimationFrame(() => {

        if (
          data.user.systemRole === 'admin'
        ) {

          navigate('/admin');

        } else {

          navigate('/dashboard');

        }

      });

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }

  };
  return (
    <div>
      {dataUser?.message && (
        <div className="flex items-center gap-2 bg-red-100 border border-red-300 text-red-700 rounded-xl px-4 py-3 mb-4"
          role="alert">
          <span>{dataUser?.message}</span>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          label="Password"
          type="password"
          placeholder="********"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition">
          Login
        </button>

      </form>
      <p className="text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link to="/signUp"
          className="text-purple-600 cursor-pointer">
          Sign up
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;