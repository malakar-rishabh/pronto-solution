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

export interface SolutionProduct {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
  buttonText: string;
}

export interface SolutionDetail {
  slug: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  icon: Solution["icon"];

  benefits: {
    title: string;
    subtitle: string;
    icon: "leaf" | "shield" | "energy" | "rupee";
  }[];

  productsTitle: string;
  products: SolutionProduct[];
  quoteTitle: string;
}