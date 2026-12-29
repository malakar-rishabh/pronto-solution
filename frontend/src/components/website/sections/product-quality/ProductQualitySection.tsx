import Image from "next/image";
import Link from "next/link";

import {
  Gem,
  ShieldCheck,
  Sun,
  Settings,
  BatteryCharging,
  Zap,
  ClipboardList,
  LayoutGrid,
  Award,
  Headset,
  Phone,
  CheckCircle2,
  ArrowRight,
  MonitorSmartphone,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import type {
  ProductQuality,
} from "@/types/product-quality.types";

import styles from "./ProductQuality.module.css";

const qualityIcons = {
  efficiency: Gem,
  shield: ShieldCheck,
  weather: Sun,
  maintenance: Settings,
  battery: BatteryCharging,
  energy: Zap,
  monitoring: MonitorSmartphone,
};

interface ProductQualitySectionProps {
  data: ProductQuality;
}

export default function ProductQualitySection({
  data,
}: ProductQualitySectionProps) {
  const phoneNumber =
    process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim();

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
      ?.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    `Hello Pronto Solutions, I need assistance regarding ${data.title}.`
  );

  const supportFeatures = [
    "Technical Assistance",
    "After-Sales Support",
    "Expert Guidance",
  ];

  return (
    <section className={styles.section}>
      <Container>

        {/* Section Heading */}

        <div className={styles.sectionHeading}>
          <span className={styles.headingLine} />

          <h2>
            Why Choose{" "}
            <span>{data.title}?</span>
          </h2>
        </div>

        {/* Product Quality Features */}

        <div className={styles.featuresGrid}>
          {data.features.map((feature) => {
            const Icon = qualityIcons[feature.icon];

            return (
              <article
                key={feature.title}
                className={styles.featureCard}
              >
                <Icon
                  size={32}
                  strokeWidth={1.7}
                  className={styles.featureIcon}
                />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

        {/* Specifications and Variants */}

        <div className={styles.detailsGrid}>

          {/* Technical Specifications */}

          <article className={styles.detailCard}>
            <div className={styles.cardHeading}>
              <ClipboardList size={23} />

              <h3>Technical Specifications</h3>
            </div>

            <div className={styles.tableWrapper}>
              <table className={styles.specificationTable}>
                <tbody>
                  {data.specifications.map((item) => (
                    <tr key={item.label}>
                      <th scope="row">{item.label}</th>
                      <td>{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Available Variants */}

          <article className={styles.detailCard}>
            <div className={styles.cardHeading}>
              <LayoutGrid size={23} />

              <h3>Available Variants</h3>
            </div>

            <div className={styles.tableWrapper}>
              <table className={styles.variantTable}>
                <thead>
                  <tr>
                    {data.variants.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {data.variants.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((value, cellIndex) => (
                        <td key={cellIndex}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Warranty and Assurance */}

          <article className={styles.detailCard}>
            <div className={styles.cardHeading}>
              <ShieldCheck size={23} />

              <h3>Warranty & Assurance</h3>
            </div>

            <div className={styles.warrantyGrid}>
              {data.warranties.map((warranty, index) => {
                const Icon =
                  index === 0 ? Award : ShieldCheck;

                return (
                  <div
                    key={warranty.title}
                    className={styles.warrantyCard}
                  >
                    <Icon
                      size={36}
                      strokeWidth={1.7}
                    />

                    <div>
                      <strong>{warranty.duration}</strong>

                      <h4>{warranty.title}</h4>

                      <p>{warranty.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Certifications and Compliance */}

          <article className={styles.detailCard}>
            <div className={styles.cardHeading}>
              <Award size={23} />

              <h3>Certifications & Compliance</h3>
            </div>

            {data.certifications.length > 0 ? (
              <div className={styles.certificationSlider}>
                <div className={styles.certificationTrack}>
                  {[0, 1].map((group) => (
                    <div
                      key={group}
                      className={styles.certificationGroup}
                      aria-hidden={group === 1 ? true : undefined}
                    >
                      {data.certifications.map((certificate, index) => (
                        <div
                          key={`${certificate.name}-${index}`}
                          className={styles.certificationCard}
                        >
                          {certificate.image ? (
                            <Image
                              src={getImagePath(certificate.image)}
                              alt={certificate.name}
                              width={100}
                              height={65}
                              className={styles.certificationImage}
                            />
                          ) : (
                            <strong>{certificate.name}</strong>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className={styles.certificationNote}>
                Contact our team for product-specific
                certification and compliance documents.
              </p>
            )}
          </article>
        </div>

        {/* 24/7 Customer Support */}

        <div className={styles.supportCard}>

          <div className={styles.supportContent}>

            <div className={styles.supportIcon}>
              <Headset
                size={42}
                strokeWidth={1.6}
              />
            </div>

            <div className={styles.supportText}>

              <span className={styles.supportEyebrow}>
                ALWAYS HERE FOR YOU
              </span>

              <h3>
                24/7 Customer{" "}
                <span>Support</span>
              </h3>

              <p>
                From product selection to installation
                and after-sales assistance, our team
                is here to help you.
              </p>

              <div className={styles.supportFeatures}>
                {supportFeatures.map((feature) => (
                  <span key={feature}>
                    <CheckCircle2 size={16} />
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Buttons */}

          <div className={styles.supportActions}>

            {phoneNumber ? (
              <a
                href={`tel:${phoneNumber}`}
                className={styles.callButton}
              >
                <Phone size={19} />
                Call Us
                <ArrowRight size={17} />
              </a>
            ) : (
              <Link
                href="/contact"
                className={styles.callButton}
              >
                <Phone size={19} />
                Contact Us
              </Link>
            )}

            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                <FaWhatsapp size={23} />
                Chat on WhatsApp
              </a>
            ) : (
              <Link
                href="/contact"
                className={styles.whatsappButton}
              >
                <Headset size={20} />
                Get Support
              </Link>
            )}

          </div>
        </div>

      </Container>
    </section>
  );
}