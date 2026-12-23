"use client";

import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

type SubmissionStatus = {
  type: "success" | "error";
  message: string;
} | null;

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/contact.php", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.message ?? "Správu sa nepodarilo odoslať.",
        });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: result.message ?? "Ďakujem za správu. Ozvem sa vám e-mailom.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Nepodarilo sa spojiť so serverom. Skúste to, prosím, znova.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className={styles.contactForm}
      action="/contact.php"
      method="POST"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="website"
        className={styles.honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={styles.formRow}>
        <label>
          <span>Meno</span>
          <input
            type="text"
            name="name"
            placeholder="Ako sa voláte?"
            autoComplete="name"
            maxLength={200}
            required
          />
        </label>
        <label>
          <span>E-mail</span>
          <input
            type="email"
            name="email"
            placeholder="meno@firma.sk"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
      </div>

      <label>
        <span>Predmet</span>
        <input
          type="text"
          name="subject"
          placeholder="Návrh webu, aplikácie, spolupráca..."
          maxLength={200}
        />
      </label>

      <label>
        <span>Správa</span>
        <textarea
          name="message"
          placeholder="Pár slov o projekte..."
          rows={6}
          maxLength={10000}
          required
        />
      </label>

      <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Odosielam..." : "Odoslať správu"}
        <span aria-hidden="true">→</span>
      </button>
      <p
        className={`${styles.formStatus} ${
          status?.type === "error" ? styles.formStatusError : ""
        }`}
        role="status"
        aria-live="polite"
      >
        {status?.message ?? ""}
      </p>
    </form>
  );
}
