import {
  Phone,
  Mail,
  MapPin,
  Send,
  Zap,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

import type {
  ContactMethod,
} from "@/data/contact.data";

import styles from "./Contact.module.css";

const contactIcons = {
  phone: Phone,
  whatsapp: FaWhatsapp,
  email: Mail,
  location: MapPin,
};

const actionIcons = {
  phone: Phone,
  whatsapp: FaWhatsapp,
  email: Send,
  location: MapPin,
};

interface ContactCardProps {
  contact: ContactMethod;
}

export default function ContactCard({
  contact,
}: ContactCardProps) {
  const Icon = contactIcons[contact.icon];
  const ActionIcon = actionIcons[contact.icon];

  const isWhatsApp = contact.icon === "whatsapp";

  const isExternal =
    contact.icon === "whatsapp" ||
    contact.icon === "location";

  return (
    <div className={styles.contactCard}>
      <div
        className={`${styles.contactIcon} ${
          isWhatsApp ? styles.whatsappIcon : ""
        }`}
      >
        <Icon size={30} aria-hidden="true" />
      </div>

      <div className={styles.contactContent}>
        <h3>{contact.title}</h3>

        <p>
          {isWhatsApp && (
            <Zap size={16} fill="currentColor" />
          )}

          {contact.description}
        </p>
      </div>

      <a
        href={contact.href || undefined}
        aria-disabled={!contact.href}
        target={isExternal ? "_blank" : undefined}
        rel={
          isExternal
            ? "noopener noreferrer"
            : undefined
        }
        className={`${styles.contactButton} ${
          isWhatsApp
            ? styles.whatsappButton
            : ""
        }`}
      >
        {contact.buttonText}

        <ActionIcon size={19} />
      </a>
    </div>
  );
}