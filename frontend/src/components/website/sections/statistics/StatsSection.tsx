import Container from "@/components/common/Container";
import StatCard from "./StatCard";

import { statistics } from "@/data/home.data";

export default function StatsSection() {
  return (
    <section className="stats-section">
      <Container>
        <div className="stats-grid">
          {statistics.map((stat) => (
            <StatCard
              key={stat.id}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}