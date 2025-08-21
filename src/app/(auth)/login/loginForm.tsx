"use client";

import { LogIn } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "@/components/FormInput";
import { authService } from "@/services/auth";
import { useState } from "react";

// 🔹 Schema validasi dengan Zod
const loginSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setApiError(null);
    setMessage("");

    try {
      const res = await authService.login(data);
      localStorage.setItem("token", res.data.token);
      setMessage("Login berhasil 🎉");
    } catch (err: any) {
      setApiError(err.response?.data?.message || "Login gagal, coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 w-full max-w-sm sm:max-w-md lg:max-w-lg">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md sm:max-w-lg">
        {/* Header */}
        <div className="flex flex-col items-center mb-6 sm:flex-row sm:justify-center sm:gap-3">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <LogIn className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Login</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormInput
            label="Username"
            placeholder="Masukkan username"
            error={errors.username?.message}
            {...register("username")}
          />

          <FormInput
            label="Password"
            type="password"
            placeholder="Masukkan password"
            error={errors.password?.message}
            {...register("password")}
          />

          {/* API error */}
          {apiError && (
            <p className="text-sm text-red-600 font-medium">{apiError}</p>
          )}
          {message && (
            <p className="text-sm text-green-600 font-medium">{message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isSubmitting ? "Loading..." : "Login"}
          </button>
        </form>

        {/* Register link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Belum punya akun?{" "}
          <Link href="/register" className="text-blue-600 hover:underline font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
