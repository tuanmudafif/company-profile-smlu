import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validators";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { sendContactNotificationEmail } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Data formulir tidak valid. Periksa kembali isian Anda.",
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, subject, message } = parsed.data;
    let savedToDb = false;
    let companyEmail: string | undefined;

    if (isDatabaseConfigured) {
      try {
        await prisma.contactMessage.create({
          data: {
            fullName,
            email,
            phone,
            subject,
            message,
            status: "UNREAD",
          },
        });
        savedToDb = true;

        const settings = await prisma.companySetting.findUnique({
          where: { id: "default" },
          select: { email: true },
        });
        if (settings?.email && settings.email.includes("@")) {
          companyEmail = settings.email;
        }
      } catch (err) {
        console.error("Failed to save contact message:", err);
      }
    }

    const emailResult = await sendContactNotificationEmail({
      fullName,
      email,
      phone,
      subject,
      message,
      recipientEmail: companyEmail,
    });

    if (!savedToDb && !emailResult.sent) {
      return NextResponse.json(
        {
          error:
            "Layanan pesan belum terkonfigurasi sepenuhnya (Database / Resend). Silakan hubungi kami langsung melalui WhatsApp.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        savedToDb,
        emailSent: emailResult.sent,
        message: "Pesan Anda berhasil dikirim. Terima kasih telah menghubungi kami.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal saat memproses pesan Anda." },
      { status: 500 }
    );
  }
}
