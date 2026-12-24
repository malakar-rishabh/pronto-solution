export interface ProductSpecification {
  label: string;
  value: string;
  icon: "battery" | "voltage" | "warranty" | "power";
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  image: string;
  specifications: ProductSpecification[];
  popular?: boolean;
}

export interface ProductCategory {
  slug: string;
  serviceSlug: string;
  title: string;
  highlight: string;
  description: string;
  icon: "battery" | "inverter" | "solar" | "streetlight";
  products: Product[];
}