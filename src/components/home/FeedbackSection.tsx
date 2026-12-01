"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { site } from "@/data/site";

export default function FeedbackSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Masukan dari ${name}`;
    const body = `Nama: ${name}\nEmail: ${email}\n\nMasukan:\n${message}`;

    setStatus("sending");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.status === 503) {
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        setStatus("idle");
        return;
      }

      if (!response.ok) throw new Error("Feedback submission failed");

      setName("");
      setEmail("");
      setMessage("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-16 sm:py-28">
      <Container className="max-w-2xl">
        <FadeIn>
          <SectionHeading
            eyebrow="Masukan"
            title="Punya masukan untuk KABISAT?"
            description="Sampaikan saran, kritik, atau ide kegiatan untuk perkembangan KABISAT Angkatan Tujuh."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label
                htmlFor="feedback-name"
                className="mb-2 block text-sm font-medium text-navy/70"
              >
                Nama
              </label>
              <input
                id="feedback-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nama"
                className="w-full rounded-control border border-navy/15 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/70 focus:border-gold focus:ring-2 focus:ring-gold/40 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="feedback-email"
                className="mb-2 block text-sm font-medium text-navy/70"
              >
                Email
              </label>
              <input
                id="feedback-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-control border border-navy/15 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/70 focus:border-gold focus:ring-2 focus:ring-gold/40 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="mb-2 block text-sm font-medium text-navy/70"
              >
                Masukan
              </label>
              <textarea
                id="feedback-message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tulis masukan"
                className="w-full resize-none rounded-control border border-navy/15 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/70 focus:border-gold focus:ring-2 focus:ring-gold/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-control bg-gold px-6 py-3 text-sm sm:w-auto font-medium text-navy transition-[transform,background-color] duration-150 hover:bg-gold-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              Kirim masukan
              <Send size={16} />
            </button>
            <p
              aria-live="polite"
              className={
                status === "success"
                  ? "rounded-control bg-navy/5 px-4 py-3 text-sm font-medium text-navy"
                  : status === "error"
                    ? "rounded-control border border-gold-dark/40 bg-gold/10 px-4 py-3 text-sm font-medium text-gold-dark"
                    : "text-sm text-navy/70"
              }
            >
              {status === "sending"
                ? "Mengirim"
                : status === "success"
                  ? "Terima kasih, masukanmu sudah kami terima."
                  : status === "error"
                    ? "Masukan belum terkirim. Silakan coba lagi."
                    : null}
            </p>
          </form>
        </FadeIn>
      </Container>
    </section>
  );
}
