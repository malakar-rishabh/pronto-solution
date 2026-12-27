import Image from "next/image";

import {
    Headset,
    Handshake,
    ShieldCheck,
} from "lucide-react";

import Container from "@/components/common/Container";

import {
    getImagePath,
} from "@/utils/getImagePath";

import {
    contactMethods,
    contactFeatures,
} from "@/data/contact.data";

import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";

import styles from "./Contact.module.css";

const featureIcons = {
    headset: Headset,
    handshake: Handshake,
    shield: ShieldCheck,
};

export default function ContactSection() {
    return (
        <section
            className={styles.section}
            id="contact"
            aria-labelledby="contact-title"
        >
            {/* Pronto Background Branding */}

            <div
                className={styles.brandWatermark}
                aria-hidden="true"
            >
                <Image
                    src={getImagePath("/logos/pronto-icon.svg")}
                    alt=""
                    width={400}
                    height={400}
                    className={styles.watermarkImage}
                />
            </div>

            <Container className={styles.container}>
                <div className={styles.contactGrid}>
                    {/* Left Section */}

                    <div className={styles.contactInfo}>
                        {/* <span className={styles.eyebrow}>
                            Contact Us
                        </span> */}

                        <div className={styles.headingWrapper}>
                            <h1
                                id="contact-title"
                                className={styles.heading}
                            >
                                Get in Touch with

                                <span className={styles.highlight}>
                                    Pronto Solutions

                                    <svg
                                        viewBox="0 0 300 18"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M4 14 Q150 -4 296 12"
                                            fill="none"
                                            stroke="#118319"
                                            strokeWidth="5"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </span>
                            </h1>
                        </div>

                        <p className={styles.description}>
                            Have a question or need a quote?
                            We&apos;re here to help you with solar,
                            batteries, inverters and energy solutions.
                        </p>

                        <div className={styles.contactList}>
                            {contactMethods.map((contact) => (
                                <ContactCard
                                    key={contact.id}
                                    contact={contact}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Section */}

                    <div className={styles.formWrapper}>
                        <ContactForm />
                    </div>
                </div>

                {/* Bottom Support Features */}

                <div className={styles.featuresBar}>
                    {contactFeatures.map((feature) => {
                        const Icon = featureIcons[feature.icon];

                        return (
                            <div
                                key={feature.id}
                                className={styles.featureItem}
                            >
                                <Icon
                                    size={48}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />

                                <div className={styles.featureContent}>
                                    <h3>{feature.title}</h3>

                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>

            {/* Decorative Pronto Bottom Wave */}

            {/* <div
                className={styles.bottomWave}
                aria-hidden="true"
            >
                <svg
                    viewBox="0 0 1440 90"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 0 Q220 85 720 85 Q1220 85 1440 0 L1440 90 L0 90 Z"
                        fill="#ed001b"
                    />

                    <path
                        d="M0 12 Q260 90 720 90 Q1180 90 1440 12 L1440 90 L0 90 Z"
                        fill="#ffffff"
                    />

                    <path
                        d="M0 20 Q260 95 720 90 Q1180 95 1440 20 L1440 90 L0 90 Z"
                        fill="#101b48"
                    />
                </svg>
            </div> */}
        </section>
    );
}