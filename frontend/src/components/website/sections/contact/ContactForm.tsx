"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
    UserRound,
    Phone,
    Mail,
    MessageCircle,
    Send,
} from "lucide-react";

import {
    contactDetails,
} from "@/data/contact.data";

import styles from "./Contact.module.css";

const initialForm = {
    name: "",
    phone: "",
    email: "",
    message: "",
};

export default function ContactForm() {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    const updateField = (
        field: keyof typeof initialForm,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setError("");
    };

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (
            !form.name.trim() ||
            !form.phone.trim() ||
            !form.message.trim()
        ) {
            setError("Please fill all required fields.");
            return;
        }

        const phoneDigits = form.phone.replace(/\D/g, "");

        if (
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {
            setError("Please enter a valid phone number.");
            return;
        }

        const whatsappNumber =
            contactDetails.whatsapp.replace(/\D/g, "");

        if (!whatsappNumber) {
            setError(
                "Contact service is currently unavailable."
            );
            return;
        }

        const message = [
            "Hello Pronto Solutions,",
            "",
            "I would like to enquire about your services.",
            "",
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Email: ${form.email || "Not provided"}`,
            "",
            `Message: ${form.message}`,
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
        <div className={styles.formCard}>
            <span
                className={styles.formTopCorner}
                aria-hidden="true"
            />

            <span
                className={styles.formBottomCorner}
                aria-hidden="true"
            />

            <div className={styles.formHeading}>
                <Mail size={44} strokeWidth={1.8} />

                <h2>Send Us a Message</h2>
            </div>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
            >
                {/* Name */}

                <label className={styles.inputGroup}>
                    <UserRound size={22} />

                    <input
                        type="text"
                        name="name"
                        aria-label="Your Name"
                        placeholder="Your Name *"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                            updateField("name", event.target.value)
                        }
                        required
                    />
                </label>

                {/* Phone */}

                <label className={styles.inputGroup}>
                    <Phone size={22} />

                    <input
                        type="tel"
                        name="phone"
                        aria-label="Phone Number"
                        placeholder="Phone Number *"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(event) =>
                            updateField("phone", event.target.value)
                        }
                        required
                    />
                </label>

                {/* Email */}

                <label className={styles.inputGroup}>
                    <Mail size={22} />

                    <input
                        type="email"
                        name="email"
                        aria-label="Email"
                        placeholder="Email (Optional)"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) =>
                            updateField("email", event.target.value)
                        }
                    />
                </label>

                {/* Message */}

                <label
                    className={`${styles.inputGroup} ${styles.messageGroup}`}
                >
                    <MessageCircle size={24} />

                    <textarea
                        name="message"
                        aria-label="Your Message"
                        placeholder="Your Message *"
                        rows={5}
                        value={form.message}
                        onChange={(event) =>
                            updateField("message", event.target.value)
                        }
                        required
                    />
                </label>

                {error && (
                    <p
                        className={styles.formError}
                        role="alert"
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.submitButton}
                >
                    <Send size={25} />

                    Send Us Message
                </button>

                <p className={styles.formNote}>
                    Your message will open in WhatsApp.
                </p>
            </form>
        </div>
    );
}