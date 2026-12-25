import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F8FD] px-5 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#1565C0] uppercase">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#071B35] sm:text-5xl">
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#64748B]">
        Maaf, halaman yang Anda tuju tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className={buttonStyles({ variant: "primary", size: "md", className: "mt-8" })}
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>
    </div>
  );
}
