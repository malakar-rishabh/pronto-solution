import Container from "@/components/common/Container";
import ServiceCard from "./ServiceCard";

import { services } from "@/data/services.data";

export default function ServicesSection() {
  return (
    <section
      className="services-section"
      id="solutions"
    >
      <Container>
        <div className="section-heading">
          <div className="eyebrow">
            <span />
            Explore Our Solutions
          </div>

          <h2>
            Everything You Need for{" "}
            <span>Smarter Energy.</span>
          </h2>

          <p>
            From advanced battery technology to complete
            solar installations, find the right energy
            solution for your requirements.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}