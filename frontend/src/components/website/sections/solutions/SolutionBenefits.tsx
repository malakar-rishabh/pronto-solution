import {
  Leaf,
  ShieldCheck,
  IndianRupee,
  UsersRound,
} from "lucide-react";

import { solutionBenefits } from "@/data/solutions.data";

const benefitIcons = {
  leaf: Leaf,
  shield: ShieldCheck,
  rupee: IndianRupee,
  users: UsersRound,
};

export default function SolutionBenefits() {
  return (
    <div className="solution-benefits">

      {solutionBenefits.map((benefit) => {
        const Icon = benefitIcons[benefit.icon];

        return (
          <div
            className="solution-benefit-item"
            key={benefit.id}
          >

            <div className="solution-benefit-icon">
              <Icon size={42} strokeWidth={1.7} />
            </div>

            <div className="solution-benefit-text">
              <strong>{benefit.title}</strong>
              <span>{benefit.subtitle}</span>
            </div>

          </div>
        );
      })}

    </div>
  );
}