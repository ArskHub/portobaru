"use server";

import { Resend } from "resend";
import { contactSchema, type ContactValues } from "@/lib/contact";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "ardisudarmika94@gmail.com";

export async function sendEmail(values: ContactValues) {
  // Validasi ulang di server: input dari browser tidak bisa dipercaya.
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) return false;

  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY belum di-set di environment variable.");
    return false;
  }

  const { name, email, message } = parsed.data;
  const { data, error } = await new Resend(RESEND_API_KEY).emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    reply_to: email,
    to: [CONTACT_EMAIL],
    subject: `Pesan baru dari ${name} · ardee.dev`,
    text: `Nama    : ${name}\nEmail   : ${email}\n\nPesan:\n${message}`,
  });

  if (error) {
    console.error("Gagal mengirim email:", error);
    return false;
  }
  return data !== null;
}
