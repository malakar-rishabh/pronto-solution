import Image from "next/image";
import Link from "next/link";

import { ArrowRight, ChevronRight } from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./AboutPage.module.css";

export default function AboutHero() {
    return (
        <section className={styles.hero}>
            <Container className={styles.heroContainer}>
                <div className={styles.heroContent}>
                    {/* <nav
                        className={styles.breadcrumb}
                        aria-label="Breadcrumb"
                    >
                        <Link href="/">Home</Link>

                        <ChevronRight size={15} />

                        <span aria-current="page">About Us</span>
                    </nav> */}

                    <span className={styles.heroBadge}>
                        About Us
                    </span>

                    <h1 className={styles.heroHeading}>
                        Powering a

                        <span className={styles.heroHighlight}>
                            Sustainable Future
                        </span>
                    </h1>

                    <p className={styles.heroDescription}>
                        Pronto Solutions is a clean energy company
                        delivering reliable battery, solar and power
                        solutions for homes, businesses and industries.
                    </p>

                    <Link
                        href="#who-we-are"
                        className={styles.primaryButton}
                    >
                        Get to Know Us
                        <ArrowRight size={19} />
                    </Link>
                </div>

                <div className={styles.heroVisual}>
                    <div className={styles.heroImageWrapper}>
                        <Image
                            src={getImagePath("/images/about/about-hero.webp")}
                            alt="Pronto Solutions company headquarters"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 60vw"
                            className={styles.heroImage}
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}