export const energyFeatures = [
  {
    id: 1,
    title: "Solar Solutions",
    icon: "solar",
  },
  {
    id: 2,
    title: "Battery Storage",
    icon: "battery",
  },
  {
    id: 3,
    title: "Power Systems",
    icon: "power",
  },
  {
    id: 4,
    title: "Energy Optimization",
    icon: "settings",
  },
] as const;

export const solutionOptions = [
  { label: "Solar + Battery", value: "hybrid" },
  { label: "Solar Solutions", value: "solar" },
  { label: "Battery Storage", value: "battery" },
  { label: "Power Optimization", value: "power" },
] as const;

export const locationOptions = [
  "Madhya Pradesh",
  "Maharashtra",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "Delhi",
  "Karnataka",
  "Other",
];

export const facilityOptions = [
  "Residential",
  "Commercial / Industrial",
  "Agricultural",
  "Institutional",
];