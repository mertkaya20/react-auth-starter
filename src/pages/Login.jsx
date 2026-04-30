import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginSchema } from "../schemas/authSchemas";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

const Login = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ resolver: yupResolver(loginSchema), mode: "onBlur" });
  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_API_KEY;

  const onSubmit = async (data) => {
    const { email, password, remember } = data;
    setIsLoading(true);
    try {
      const response = await axios.post(
        "https://reqres.in/api/login",
        { email, password },
        { headers: { "x-api-key": apiKey } },
      );
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("token", response.data.token);
      navigate("/");
    } catch {
      setErrorMessage("Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider); // firebase'e auth ve provider'ı veriyorsun o sana token dönüyor
      const token = await result.user.getIdToken(); // result.user giriş yapan kullanıcının bilgileri içinde email displayname photoURL vs. var getIdToken fonksiyonu ise bu kullanıcı için imzalanmış özel JWT token üretiyor token 1 saat geçerli.
      const remember = watch("remember");
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("token", token);
      navigate("/");
    } catch {
      setErrorMessage("Google sign-in failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="h-1 bg-blue-600"></div>

        <div className="p-10">
          <p className="text-xs font-medium tracking-widest text-slate-400 uppercase mb-2">
            Welcome back
          </p>
          <h1 className="font-serif text-3xl font-normal text-slate-800 mb-1">
            Good to see you.
          </h1>
          <p className="text-sm text-slate-400 font-light mb-8">
            Sign in to your account and pick up where you left off.
          </p>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-500 tracking-wide mb-1.5">
                Email address
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="example@mail.com"
                className="w-full h-10 px-3.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 text-sm placeholder:text-slate-300 placeholder:font-light outline-none focus:border-slate-400 transition-colors"
              />
              {errors.email && (
                <p className="text-red-500 font-light text-sm">
                  ⚠ {errors.email.message}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-500 tracking-wide mb-1.5">
                Password
              </label>
              <input
                type="password"
                {...register("password")}
                placeholder="••••••••"
                className="w-full h-10 px-3.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 text-sm placeholder:text-slate-300 outline-none focus:border-slate-400 transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 font-light text-sm">
                  ⚠ {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  {...register("remember")}
                  className="w-3.5 h-3.5 accent-blue-600"
                />
                <label
                  htmlFor="remember"
                  className="text-xs text-slate-400 font-light"
                >
                  Remember me
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-blue-50 rounded-lg text-sm font-medium tracking-wide transition-colors"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
            {errorMessage && (
              <p className="text-xs text-red-500 mt-2">{errorMessage}</p>
            )}
          </form>
          <p className="text-xs text-slate-400 font-light mt-2">
            Demo:{" "}
            <span className="text-slate-500 font-medium">
              eve.holt@reqres.in
            </span>{" "}
            / <span className="text-slate-500 font-medium">cityslicka</span>
          </p>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-100"></div>
            <span className="text-xs text-slate-300 font-light">
              or continue with
            </span>
            <div className="flex-1 h-px bg-slate-100"></div>
          </div>

          <button
            disabled={isLoading}
            onClick={handleGoogleLogin}
            className="w-full h-10 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-slate-400 font-light mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:text-blue-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
