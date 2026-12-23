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
    <article className="solution-card">

      {/* Solution Image */}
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

      {/* Gradient Overlay */}
      <div className="solution-card-overlay" />

      {/* Card Content */}
      <div className="solution-card-content">

        {/* Icon and Title in Same Row */}
        <div className="solution-card-heading">

          <div className="solution-card-icon">
            <Icon size={30} strokeWidth={1.8} />
          </div>

          <h3>{solution.title}</h3>

        </div>

        <p>{solution.description}</p>

        <Link
          href={solution.href}
          className="solution-card-link"
        >
          Explore Solutions
          <ArrowRight size={18} />
        </Link>

      </div>

    </article>
  );
}