import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import * as z from "zod";

// Mirrors the schema in app/contact/page.tsx. If you change the fields or the
// enum options on the form, update both places to keep them in sync.
const ContactFormSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email(),
  job_title: z.string().optional(),
  company_name: z.string().optional(),
  help: z.enum([
    "Evaluate Custos Stator for my company",
    "Get a quote",
    "General question",
    "Other",
  ]),
  services: z.enum([
    "Web Design & Development",
    "Digital Software",
    "AI & Machine Learning",
    "Geospatial Intelligence",
    "Not sure yet",
  ]),
  info: z.string().optional(),
  terms: z.boolean().refine((v) => v === true),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Re-validate on the server — never trust that the request actually came
  // from your own form; anyone can POST directly to this endpoint.
  const parsed = ContactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const {
    first_name,
    last_name,
    email,
    job_title,
    company_name,
    help,
    services,
    info,
  } = parsed.data;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const mailOptions = {
    from: `"Custos Stator Website" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `New enquiry — ${first_name} ${last_name} (${services})`,
    html: `
      <h1>New Contact Form Submission</h1>
      <p><strong>Name:</strong> ${first_name} ${last_name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Job title:</strong> ${job_title || "—"}</p>
      <p><strong>Company:</strong> ${company_name || "—"}</p>
      <p><strong>Service interested in:</strong> ${services}</p>
      <p><strong>How can we help:</strong> ${help}</p>
      <p><strong>Message:</strong><br/>${info || "—"}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}