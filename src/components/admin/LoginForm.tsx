"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (!result || result.error) {
        setError(
          "Email atau password tidak sesuai, atau akun admin belum dikonfigurasi pada database."
        );
        return;
      }

      toast({
        type: "success",
        title: "Berhasil masuk",
        description: "Mengarahkan ke Dashboard Admin...",
      });
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat proses autentikasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#EAF3FF]/70 via-white to-[#F5F8FD] px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandLogo variant="dark" />
        </div>

        <div className="rounded-[32px] border border-[#071B35]/8 bg-white p-8 apple-shadow sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF3FF] text-[#0B3D91]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-xl font-semibold text-[#071B35]">
                Portal Admin
              </h1>
              <p className="text-xs text-[#64748B]">
                Khusus administrator terdaftar
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-700"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-[#071B35]"
              >
                Email Administrator
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@perusahaan.co.id"
                className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-[#F8FAFC] px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold text-[#071B35]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-[#F8FAFC] px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                "Masuk ke Dashboard"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-[#64748B]">
            Registrasi publik dinonaktifkan demi keamanan. Akun admin dikelola
            melalui environment variables dan proses seed server.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] transition-colors hover:text-[#0B3D91]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Website Publik
          </Link>
        </div>
      </div>
    </div>
  );
}
