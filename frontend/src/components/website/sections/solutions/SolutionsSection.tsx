import Container from "@/components/common/Container";

import SolutionCard from "./SolutionCard";
import SolutionBenefits from "./SolutionBenefits";

import { solutions } from "@/data/solutions.data";

export default function SolutionsSection() {
  return (
    <section
      className="right-solutions-section"
      id="find-right-solution"
      aria-labelledby="right-solutions-heading"
    >

      {/* Decorative Top Wave */}
      <div
        className="solutions-top-wave"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 65"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 H1440 V35
               C1250,-10 1100,65 900,40
               C650,5 400,10 220,15
               C100,10 50,20 0,45 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Decorative Leaf */}
      <div
        className="solutions-decoration"
        aria-hidden="true"
      />

      <Container className="right-solutions-container">

        {/* Section Heading */}
        <div className="right-solutions-heading">

          <div className="solutions-eyebrow">
            <span />
            Find the Right Solution
          </div>

          <h2 id="right-solutions-heading">
            Your Energy Needs.{" "}
            <span>Our Smart Solutions.</span>
          </h2>

          <p>
            Whether you're powering your home,
            business or industry, we'll help you
            find the perfect energy solution.
          </p>

        </div>

        {/* Solution Cards */}
        <div className="right-solutions-grid">

          {solutions.map((solution) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
            />
          ))}

        </div>

        {/* Mobile Scroll Hint */}
        <p className="solutions-swipe-hint">
          Swipe to explore more →
        </p>

        {/* Benefits Section */}
        {/* <SolutionBenefits /> */}

      </Container>

    </section>
  );
}