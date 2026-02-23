import React from 'react';
import bgImage from "../assets/bgImage.jpeg";
import { Input, Button } from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from 'zod';
import axios from 'axios';
import { Link } from 'react-router-dom';
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { handleSubmit, register, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const getInputProps = (type, label, error) => ({
    type,
    label,
    variant: "bordered",
    radius: "lg",
    size: "lg",
    isInvalid: !!error,
    errorMessage: error?.message,
  });

  async function onLogin(data) {
    console.log(data);

  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        <div
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          className="relative text-white p-10 lg:p-12 flex flex-col justify-center overflow-hidden min-h-120"
        >
          <div className="absolute inset-0 bg-linear-to-br from-emerald-900/75 via-teal-900/70 to-cyan-900/65 backdrop-blur-sm" />

          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/90 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-emerald-700 font-bold text-xl">G</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">Growgress</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight drop-shadow-lg">
              Welcome Back
            </h1>

            <p className="text-lg sm:text-xl text-white/90 max-w-md font-light">
              Log in to continue your growth journey, track your progress, and unlock new levels of productivity.
            </p>

            <div className="pt-6">
              <div className="w-20 h-20 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-xl rotate-6" />
            </div>
          </div>
        </div>

        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">Sign In</h2>
          <p className="text-gray-500 mb-8">Enter your credentials to access your account</p>

          <form onSubmit={handleSubmit(onLogin)} className="space-y-6">
            <Input
              {...register('email')}
              {...getInputProps("email", "Email address", errors.email)}
              placeholder="name@example.com"
            />

            <Input
              {...register('password')}
              {...getInputProps("password", "Password", errors.password)}
              placeholder="••••••••"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                Remember me
              </label>

              <a href="#" className="text-emerald-600 hover:text-emerald-800 font-medium">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              radius="lg"
              size="lg"
              className="w-full bg-linear-to-r from-emerald-600 to-teal-600 text-white font-semibold hover:opacity-90 transition shadow-md"
            >
              Log In
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-emerald-600 font-medium hover:underline">
              Sign up
            </Link>
          </p>

          <div className="mt-10 text-xs text-gray-400 text-center flex justify-center gap-6">
            <span className="hover:text-gray-600 cursor-pointer">Privacy</span>
            <span className="hover:text-gray-600 cursor-pointer">Terms</span>
            <span className="hover:text-gray-600 cursor-pointer">Support</span>
          </div>
        </div>
      </div>
    </div>
  );
}