import Image from "next/image";
import Link from "next/link";
import { getImagePath } from "@/utils/getImagePath";

import {
  House,
  Store,
  Factory,
  LampFloor,
  ArrowRight,
} from "lucide-react";

import type { Solution } from "@/types/solution.types";

const solutionIcons = {
  home: House,
  business: Store,
  industry: Factory,
  lighting: LampFloor,
};

interface SolutionCardProps {
  solution: Solution;
}

export default function SolutionCard({
  solution,
}: SolutionCardProps) {
  const Icon = solutionIcons[solution.icon];

  return (
    <Link
      href={solution.href}
      className="solution-card"
      aria-label={`Explore ${solution.title}`}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="solution-card-image">
        <Image
          src={getImagePath(solution.image)}
          alt={solution.title}
          fill
          sizes="(max-width: 768px) 80vw,
                 (max-width: 1100px) 50vw,
                 25vw"
          className="solution-image"
        />
      </div>

      <div className="solution-card-overlay" />

      <div className="solution-card-content">
        <div className="solution-card-heading">
          <div className="solution-card-icon">
            <Icon size={30} strokeWidth={1.8} />
          </div>

          <h3>{solution.title}</h3>
        </div>

        <p>{solution.description}</p>

        <span className="solution-card-link">
          Explore Solutions
          <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
}