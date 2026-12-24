export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  href?: string;
  icon:
    | "battery"
    | "inverter"
    | "solar"
    | "streetlight"
    | "home"
    | "factory";
}