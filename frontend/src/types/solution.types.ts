export interface Solution {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
  icon: "home" | "business" | "industry" | "lighting";
}

export interface SolutionBenefit {
  id: number;
  title: string;
  subtitle: string;
  icon: "leaf" | "shield" | "rupee" | "users";
}