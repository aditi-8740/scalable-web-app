import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/register", form);
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="p-6 shadow-lg w-96 space-y-4">
        <h2 className="text-2xl font-bold">Register</h2>
        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border" required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border" required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 border" required />
        <button className="w-full bg-blue-500 text-white p-2">Register</button>
      </form>
    </div>
  );
}

export default Register;