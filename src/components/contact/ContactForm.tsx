"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { z } from "zod";
import { contactMessageSchema } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

type ContactFormValues = z.infer<typeof contactMessageSchema>;

export function ContactForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitted(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(json.error || "Gagal mengirim pesan. Silakan coba lagi.");
      }

      setSubmitted(true);
      reset();
      toast({
        type: "success",
        title: "Pesan terkirim",
        description:
          json.message || "Terima kasih, tim kami akan segera merespons pesan Anda.",
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Terjadi kesalahan saat mengirim pesan.";
      toast({
        type: "error",
        title: "Gagal mengirim pesan",
        description: message,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[32px] border border-[#071B35]/8 bg-[#F5F8FD] p-7 sm:p-10"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#071B35]">
          Kirim Pesan
        </h2>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Isi formulir berikut untuk terhubung dengan tim PT SARANA MITRALINDO UTAMA.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[#EAF3FF] px-4 py-3.5 text-sm text-[#0B3D91]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            Terima kasih. Pesan Anda telah diterima dan dicatat oleh sistem kami.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#071B35]"
          >
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Masukkan nama lengkap"
            className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-white px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#071B35]"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.com"
            className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-white px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#071B35]"
          >
            Nomor Telepon <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0812xxxxxxxx"
            className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-white px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#071B35]"
          >
            Subjek <span className="text-red-500">*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="Topik pesan Anda"
            className="h-12 w-full rounded-2xl border border-[#071B35]/12 bg-white px-4 text-sm text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
            {...register("subject")}
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-red-600">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#071B35]"
        >
          Pesan <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tuliskan pertanyaan atau kebutuhan Anda secara singkat..."
          className="w-full rounded-2xl border border-[#071B35]/12 bg-white px-4 py-3.5 text-sm leading-relaxed text-[#071B35] placeholder:text-slate-400 transition-all focus:border-[#1565C0] focus:outline-none focus:ring-4 focus:ring-[#1565C0]/10"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            Kirim Pesan
            <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
