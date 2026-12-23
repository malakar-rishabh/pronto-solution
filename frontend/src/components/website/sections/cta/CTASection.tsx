import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImagePath } from "@/utils/getImagePath";

import Container from "@/components/common/Container";

export default function CTASection() {
  return (
    <section className="cta-section">
      <Container>
        <div className="cta-banner">
          <Image
            src={getImagePath("/images/hero/solar-banner.webp")}
            alt=""
            fill
            sizes="100vw"
            className="cta-background"
          />

          <div className="cta-overlay" />

          <div className="cta-brand">
            <Image
              src={getImagePath("/logos/pronto-icon.svg")}
              alt=""
              width={260}
              height={260}
            />
          </div>

          <div className="cta-content">
            <h2>
              Not Sure What You Need?
              <span>We’ll Help You Find It.</span>
            </h2>

            <p>
              Tell us about your requirement, and we'll
              suggest the right solar or battery solution
              for you.
            </p>

            <Link
              href="/contact"
              className="btn btn-white"
            >
              Get Expert Advice
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}