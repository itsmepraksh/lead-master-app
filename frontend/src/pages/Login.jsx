import axios from "../utils/axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [formData, setFormData] = useState(null);

  const navigate = useNavigate();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitHandler = async (data) => {
    const { email, password } = data;

    try {
      const response = await axios.post("/login", { email, password });

      if (response.status === 200) {
        toast.success(response.data.message || "Login successful");
        navigate("/exam_start");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
      console.error("Login error:", err);
    }

    reset();
  };

  // useEffect(() => {
  //   const renderData = async () => {
  //     if (formData != null) {
  //       console.log(formData);
  //       let { email, password } = formData;

  //       try {
  //         const response = await axios.post("/login", {
  //           email,
  //           password,
  //         });

  //         if(response){
  //           console.log("response", response.data);
  //           toast.success(response.data.message);
  //           navigate("/exam_start");
  //         }
  //         else{
  //            throw new err("Invalid credentials")
  //         }

  //       } catch (err) {
  //         toast.error("something got wrong");
  //         console.error("Error", err);
  //       }
  //     }
  //   };

  //   renderData();
  // }, [formData]);

  return (
    <div className="flex h-[88vh] items-center justify-center bg-zinc-900">
      <div className="w-full max-w-[90%] bg-zinc-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-zinc-100">
          Login
        </h2>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="w-full p-3 border border-zinc-600 rounded bg-zinc-700 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <small className="text-red-300 my-4">
            {errors.email && "Name is required"}
          </small>
          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full p-3 border border-zinc-600 rounded bg-zinc-700 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <small className="text-red-300 my-4">
            {errors.password && "Password is required"}
          </small>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition cursor-pointer"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-zinc-400">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-400 hover:underline cursor-pointer"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
