"use client"; // Required for React Router v7 + file-based routing
import * as React from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { apiService } from "~/services/apiService";

export interface ILoginProps {}

export default function Login(props: ILoginProps) {
  const navigate = useNavigate();
   const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {

    if (data.email && data.password) {
      reset();
      try {
        const response:any = await apiService.post("/login", {
          email: data.email,
          password: data.password,
        });
        if (response) {
          localStorage.setItem("token", JSON.stringify(response?.accessToken));
          localStorage.setItem("refreshToken", JSON.stringify(response?.refreshToken));
          localStorage.setItem("role", JSON.stringify(response?.user?.role)); // or 'user'
          localStorage.setItem("user", JSON.stringify(response?.user)); 
          navigate("/dashboard");
        }
      } catch (error: any) {
        setError(error.response?.data?.message || "Login failed");
      }
    }
  };

  useEffect(() => {
    // Check if token exists
    const token: any = JSON.parse(localStorage?.getItem("token") || false);

    if (token) {
      // Optional: Verify token validity with backend
      // If valid, redirect to dashboard
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Link to="/">
            <h1 className="text-center  text-2xl/9 font-bold text-green-500">
              pecta Canada
            </h1>
          </Link>
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-gray-900"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email",
                    },
                  })}
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors?.email && (
                  <p className="text-red-500">{`${errors?.email?.message}`}</p>
                )}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Password
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  {...register("password", {
                    required: "Password is required",
                  })}
                  id="password"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {errors?.password && (
                  <p className="text-red-500">{`${errors?.password?.message}`}</p>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
            </div>
          </form>
          <p className="text-red-500">{error}</p>
          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Not a member?
            <Link
              to="/Register"
              className="font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Register Page
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
