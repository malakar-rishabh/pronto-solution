"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  UserRound,
  Phone,
  Mail,
  House,
  List,
  ChevronDown,
  Send,
  Zap,
} from "lucide-react";

import styles from "./SolutionDetails.module.css";

interface Props {
  title: string;
  solutionName: string;
}

export default function SolutionQuoteForm({
  title,
  solutionName,
}: Props) {
  const [error, setError] = useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    const whatsappNumber =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
        ?.replace(/\D/g, "");

    if (!whatsappNumber) {
      setError(
        "WhatsApp support is currently unavailable. Please visit our Contact Us page."
      );
      return;
    }

    const formData = new FormData(event.currentTarget);

    const message = [
      "Hello Pronto Solutions,",
      "",
      "I would like to request an energy solution quote.",
      "",
      `Solution: ${solutionName}`,
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Email: ${formData.get("email") || "Not provided"}`,
      `City: ${formData.get("city") || "Not provided"}`,
      `Monthly Units: ${formData.get("units") || "Not sure"}`,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}` +
      `?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className={styles.quoteCard}>
      <h2 className={styles.quoteTitle}>
        <Zap size={27} />
        {title}
      </h2>

      <form
        className={styles.quoteForm}
        onSubmit={handleSubmit}
      >
        <div className={styles.formField}>
          <UserRound size={20} />

          <input
            name="name"
            type="text"
            placeholder="Your Name *"
            aria-label="Your name"
            autoComplete="name"
            required
          />
        </div>

        <div className={styles.formField}>
          <Phone size={20} />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number *"
            aria-label="Phone number"
            autoComplete="tel"
            minLength={10}
            required
          />
        </div>

        <div className={styles.formField}>
          <Mail size={20} />

          <input
            name="email"
            type="email"
            placeholder="Email (Optional)"
            aria-label="Email"
            autoComplete="email"
          />
        </div>

        <div className={styles.formField}>
          <House size={20} />

          <input
            name="city"
            type="text"
            placeholder="Your City"
            aria-label="City"
            autoComplete="address-level2"
          />
        </div>

        <div className={styles.formField}>
          <List size={20} />

          <select
            name="units"
            defaultValue=""
            aria-label="Estimated monthly units"
          >
            <option value="" disabled>
              Estimated Monthly Units
            </option>

            <option value="Below 100">
              Below 100 Units
            </option>

            <option value="100 - 300">
              100 - 300 Units
            </option>

            <option value="300 - 500">
              300 - 500 Units
            </option>

            <option value="500 - 1000">
              500 - 1000 Units
            </option>

            <option value="Above 1000">
              Above 1000 Units
            </option>

            <option value="Not sure">
              Not Sure
            </option>
          </select>

          <ChevronDown size={17} />
        </div>

        {error && (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className={styles.submitButton}
        >
          <Send size={21} />
          Request a Quote
        </button>
      </form>
    </div>
  );
}