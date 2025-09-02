import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import axios from "../utils/axios";

const Register = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const submitHandler = async (data) => {
    const { name, email, password } = data;

    try {
      const response = await axios.post("/register", { email, password, name });

      if (response.status === 200) {
        toast.success(response.data.message || "Register successful");
        navigate("/login");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Register failed");
      console.error("Register Error:", err);
    }

    reset();
  };
  
  return (
    <div className="flex h-[88vh] items-center justify-center bg-zinc-900">
      <div className="w-full max-w-[90%] bg-zinc-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-zinc-100">
          Register
        </h2>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            {...register("name", { required: true })}
            className="w-full p-3 border border-zinc-600 rounded bg-zinc-700 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <small className="text-red-300 my-4">
            {errors.name && "Name is required"}
          </small>

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="w-full p-3 border border-zinc-600 rounded bg-zinc-700 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <small className="text-red-300 my-4">
            {errors.name && "Name is required"}
          </small>
          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full p-3 border border-zinc-600 rounded bg-zinc-700 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <small className="text-red-300 my-4">
            {errors.name && "Name is required"}
          </small>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition cursor-pointer"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-zinc-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:underline cursor-pointer"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
