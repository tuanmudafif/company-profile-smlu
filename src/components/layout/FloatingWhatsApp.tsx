"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

interface FloatingWhatsAppProps {
  phone: string;
  message: string;
}

export function FloatingWhatsApp({ phone, message }: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(phone, message);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi PT Sarana Mitralindo Utama melalui WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0B3D91] px-4 py-3.5 text-sm font-medium text-white shadow-[0_18px_40px_-10px_rgba(11,61,145,0.65)] ring-1 ring-white/20 transition-colors hover:bg-[#1565C0] sm:right-7 sm:bottom-7 sm:px-5"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
        <MessageCircle className="h-4 w-4" />
        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#38BDF8] ring-2 ring-[#0B3D91]" />
      </span>
      <span className="hidden pr-0.5 sm:inline">WhatsApp</span>
    </motion.a>
  );
}
