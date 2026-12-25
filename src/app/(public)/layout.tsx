import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { getCompanySettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: settings } = await getCompanySettings();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar companyName={settings.companyName} logoUrl={settings.logoUrl} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <FloatingWhatsApp
        phone={settings.whatsappNumber}
        message={settings.whatsappMessage}
      />
    </div>
  );
}
