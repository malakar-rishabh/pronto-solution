
import Image from "next/image";
import Link from "next/link";

import {
  House,
  Store,
  Factory,
  LampFloor,
  Leaf,
  ShieldCheck,
  Sprout,
  IndianRupee,
  ArrowRight,
  ChevronRight,
  MessagesSquare,
  ClipboardList,
  Settings,
  Zap,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import type { SolutionDetail } from "@/types/solution.types";

import ProductQualitySection from
  "@/components/website/sections/product-quality/ProductQualitySection";

import { solarPanelQuality } from
  "@/data/product-quality.data";

import SolutionQuoteForm from "./SolutionQuoteForm";
import styles from "./SolutionDetails.module.css";

const solutionIcons = {
  home: House,
  business: Store,
  industry: Factory,
  lighting: LampFloor,
};

const benefitIcons = {
  leaf: Leaf,
  shield: ShieldCheck,
  energy: Sprout,
  rupee: IndianRupee,
};

const processSteps = [
  {
    title: "Consultation",
    description: "Share your energy needs",
    icon: MessagesSquare,
  },
  {
    title: "Site Assessment",
    description: "We analyze your site and requirements",
    icon: ClipboardList,
  },
  {
    title: "Solution & Installation",
    description:
      "Get a customized system with professional installation",
    icon: Settings,
  },
  {
    title: "Start Saving",
    description:
      "Generate clean energy and reduce your bills",
    icon: Zap,
  },
];

interface Props {
  solution: SolutionDetail;
}

export default function SolutionDetails({
  solution,
}: Props) {
  const Icon = solutionIcons[solution.icon];

  return (
    <main className={styles.page}>
      <Container>

        {/* Hero Section */}

        <section className={styles.hero}>
          <div className={styles.heroContent}>

            {/* Breadcrumb */}

            <nav
              className={styles.breadcrumb}
              aria-label="Breadcrumb"
            >
              <Link href="/">
                <House size={16} />
                Home
              </Link>

              <ChevronRight size={14} />

              <Link href="/#find-right-solution">
                Solutions
              </Link>

              <ChevronRight size={14} />

              <span>
                {solution.title} {solution.highlight}
              </span>
            </nav>

            {/* Hero Heading */}

            <div className={styles.heroHeading}>
              <div className={styles.heroIcon}>
                <Icon size={46} strokeWidth={1.8} />
              </div>

              <div>
                <h1>
                  {solution.title}{" "}
                  <span>{solution.highlight}</span>
                </h1>

                <p>{solution.description}</p>
              </div>
            </div>

            {/* Benefits */}

            <div className={styles.benefits}>
              {solution.benefits.map((benefit) => {
                const BenefitIcon =
                  benefitIcons[benefit.icon];

                return (
                  <div
                    key={benefit.title}
                    className={styles.benefit}
                  >
                    <div className={styles.benefitIcon}>
                      <BenefitIcon size={28} />
                    </div>

                    <div>
                      <strong>{benefit.title}</strong>
                      <span>{benefit.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hero Image */}

          <div className={styles.heroVisual}>
            <div className={styles.heroDecoration} />

            <div className={styles.heroImage}>
              <Image
                src={getImagePath(solution.image)}
                alt={`${solution.title} ${solution.highlight}`}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 55vw"
              />
            </div>
          </div>
        </section>

        {/* Main Content */}

        <div className={styles.contentGrid}>
          <div className={styles.leftContent}>

            {/* Product Cards */}

            <section>
              <h2 className={styles.sectionTitle}>
                {solution.productsTitle}
              </h2>

              <div className={styles.productsGrid}>
                {solution.products.map((product) => (
                  <Link
                    key={product.id}
                    href={product.href}
                    className={styles.productCard}
                  >
                    <div className={styles.productImage}>
                      <Image
                        src={getImagePath(product.image)}
                        alt={product.title}
                        fill
                        sizes="150px"
                      />
                    </div>

                    <div className={styles.productContent}>
                      <h3>{product.title}</h3>

                      <p>{product.description}</p>

                      <span className={styles.productButton}>
                        {product.buttonText}
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {(
              solution.icon === "home" ||
              solution.icon === "business" ||
              solution.icon === "industry" ||
              solution.icon === "lighting"
            ) && (
                <ProductQualitySection data={solarPanelQuality} />
              )}

            {/* How It Works */}

            <section className={styles.processSection}>
              <h2 className={styles.sectionTitle}>
                How It Works
              </h2>

              <div className={styles.processGrid}>
                {processSteps.map((step, index) => {
                  const StepIcon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className={styles.processStep}
                    >
                      <div className={styles.processIcon}>
                        <StepIcon size={32} />
                      </div>

                      <h3>{step.title}</h3>
                      <p>{step.description}</p>

                      {index < processSteps.length - 1 && (
                        <ArrowRight
                          size={22}
                          className={styles.processArrow}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Quote Form */}

          {/* <aside className={styles.quoteSidebar}>
            <SolutionQuoteForm
              title={solution.quoteTitle}
              solutionName={
                `${solution.title} ${solution.highlight}`
              }
            />
          </aside> */}
        </div>

      </Container>

      {/* Product Quality & Customer Support */}

    </main>
  );
}
