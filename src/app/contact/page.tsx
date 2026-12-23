import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { contactEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact and advertising",
  description: "Contact freeInstead with advertising inquiries or general questions.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <Link href="/" className="font-bold text-[var(--primary)]">
        ← freeInstead
      </Link>
      <h1 className="mt-8 text-4xl font-bold">Contact and advertising</h1>
      <p className="mt-4 leading-7 text-[#64728e]">
        Interested in advertising on freeInstead, or have a question? Send a message and I’ll get back to you.
      </p>
      <p className="mt-3 text-sm">
        Email:{" "}
        <a
          href={`mailto:${contactEmail}`}
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          {contactEmail}
        </a>
      </p>
      <ContactForm />
    </main>
  );
}
