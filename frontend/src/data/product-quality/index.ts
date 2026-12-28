import type { ProductQuality } from "@/types/product-quality.types";

import { solarPanelQuality } from "./solar-panel.data";
import { batteryQuality } from "./battery.data";
import { inverterQuality } from "./inverter.data";
import { streetLightQuality } from "./street-light.data";

export {
  solarPanelQuality,
  batteryQuality,
  inverterQuality,
  streetLightQuality,
};

export const productQualityMap: Record<
  string,
  ProductQuality
> = {
  // Solution Pages
  home: solarPanelQuality,
  business: solarPanelQuality,
  industry: solarPanelQuality,
  lighting: streetLightQuality,

  // Product Pages
  "lithium-batteries": batteryQuality,
  "solar-inverters": inverterQuality,
  "solar-street-lights": streetLightQuality,
  "solar-power-plants": solarPanelQuality,
  "solar-pumps": solarPanelQuality,
  "commercial-solar": solarPanelQuality,
};