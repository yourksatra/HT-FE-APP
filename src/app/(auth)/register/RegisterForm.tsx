"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import FormInput from "@/components/FormInput";
import axiosInstance from "@/lib/axios";

const registerSchema = z.object({
  username: z.string().min(3, "Username minimal 3 karakter"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["User", "Admin"], {
    errorMap: () => ({ message: "Pilih role" }),
  }),
});

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const onSubmit = async (data: RegisterSchema) => {
    setLoading(true);
    setApiError(null);
    setSuccessMsg(null);

    try {
      const res = await axiosInstance.post("/register", data);
      setSuccessMsg("Registrasi berhasil, silakan login.");
      reset();
    } catch (err: any) {
      setApiError(err.response?.data?.message || "Registrasi gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 w-full max-w-sm sm:max-w-md lg:max-w-lg">
      <div className="w-full max-w-md md:max-w-xl">
        <div className="bg-white shadow-md rounded-2xl p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center gap-3 mb-6 sm:flex-row sm:justify-center sm:gap-2">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
              <UserPlus size={28} />
            </div>
            <h1 className="text-xl md:text-2xl font-semibold">
              Create Account
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              label="Username"
              placeholder="Enter username"
              type="text"
              error={errors.username?.message}
              {...register("username")}
            />

            <FormInput
              label="Password"
              placeholder="Enter password"
              type="password"
              error={errors.password?.message}
              {...register("password")}
            />

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Role
              </label>
              <select
                {...register("role")}
                className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select Role --</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
              {errors.role && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* API Error / Success */}
            {apiError && (
              <p className="text-sm text-red-600 font-medium">{apiError}</p>
            )}
            {successMsg && (
              <p className="text-sm text-green-600 font-medium">{successMsg}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {/* Link to login */}
          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
