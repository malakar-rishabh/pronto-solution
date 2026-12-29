import {
  ShieldCheck,
  IndianRupee,
  Leaf,
  MonitorSmartphone,
} from "lucide-react";

import type { WhyChooseBenefit } from "@/types/why-choose.types";

const benefitIcons = {
  shield: ShieldCheck,
  rupee: IndianRupee,
  leaf: Leaf,
  monitoring: MonitorSmartphone,
};

interface WhyChooseCardProps {
  benefit: WhyChooseBenefit;
}

export default function WhyChooseCard({
  benefit,
}: WhyChooseCardProps) {
  const Icon = benefitIcons[benefit.icon];

  return (
    <article className="why-choose-card">
      <div
        className={`why-choose-card-icon ${
          benefit.icon === "rupee"
            ? "why-choose-rupee-icon"
            : ""
        }`}
      >
        <Icon
          size={38}
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>

      <h3>{benefit.title}</h3>

      <p>{benefit.description}</p>
    </article>
  );
}