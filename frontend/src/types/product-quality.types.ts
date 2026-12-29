export type QualityIcon =
  | "efficiency"
  | "shield"
  | "weather"
  | "maintenance"
  | "battery"
  | "energy"
  | "monitoring";

export interface QualityFeature {
  title: string;
  description: string;
  icon: QualityIcon;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductWarranty {
  duration: string;
  title: string;
  description: string;
}

export interface ProductCertification {
  name: string;
  description?: string;
  image?: string;
  href?: string;
}

export interface ProductQuality {
  title: string;

  features: QualityFeature[];

  specifications: ProductSpecification[];

  variants: {
    columns: string[];
    rows: string[][];
  };

  warranties: ProductWarranty[];

  certifications: ProductCertification[];
}