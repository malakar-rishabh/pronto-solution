import Image from "next/image";
import Link from "next/link";
import { getImagePath } from "@/utils/getImagePath";


import {
  ArrowRight,
  Leaf,
  Layers3,
  Headset,
} from "lucide-react";

import Container from "@/components/common/Container";

const features = [
  {
    icon: Leaf,
    title: "Clean &",
    subtitle: "Green Energy",
  },
  {
    icon: Layers3,
    title: "Complete",
    subtitle: "Solar Solutions",
  },
  {
    icon: Headset,
    title: "Professional",
    subtitle: "Support",
  },
];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <Image
         src={getImagePath("/images/hero/solar-home.webp")}
          alt="Modern home powered by Pronto solar energy"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 65vw"
          className="hero-image"
        />
      </div>

      <Container className="hero-container">
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">
            Renewable Energy & Power Solutions
            <span />
          </div>

          <h1>
            Powering a Smarter,
            <span>Sustainable Future.</span>
          </h1>

          <p className="hero-description">
            Discover reliable solar energy solutions,
            advanced lithium battery technology and
            intelligent power systems for homes,
            businesses and industries.
          </p>

          <div className="hero-buttons">
            <Link
              href="#solutions"
              className="btn btn-primary"
            >
              Explore Our Solutions
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/contact"
              className="btn btn-outline"
            >
              Get a Free Consultation
            </Link>
          </div>

          <div className="hero-features">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  className="hero-feature"
                  key={feature.title}
                >
                  <Icon size={34} strokeWidth={1.7} />

                  <div>
                    <strong>{feature.title}</strong>
                    <span>{feature.subtitle}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>

      <div className="hero-wave">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,25 C300,-20 450,30 720,40 C1000,65 1200,70 1440,10 L1440,70 L0,70 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}