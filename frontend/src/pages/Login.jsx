import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, { email, password });
      login(data);
      nav(redirect || (data.role === "admin" ? "/admin" : "/profile"));
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-16 p-6 border rounded-xl space-y-3">
      <h2 className="text-2xl font-bold">Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 rounded" required />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} className="w-full border p-2 rounded" required />
      <button className="w-full bg-amber-500 py-2 rounded font-semibold">Login</button>
      <p className="text-sm text-center">Naya user? <Link to="/register" className="text-amber-600">Register</Link></p>
    </form>
  );
}