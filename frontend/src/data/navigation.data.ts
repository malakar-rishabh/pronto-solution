export const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/#solutions",
    children: [
      {
        label: "Batteries",
        href: "/services/lithium-batteries",
      },
      {
        label: "Inverters",
        href: "/services/solar-inverters",
      },
      {
        label: "Street Lights",
        href: "/services/solar-street-lights",
      },
    ],
  },
  {
    label: "Solar Solutions",
    href: "/#solutions",
    children: [
      {
        label: "Solar Pumps",
        href: "/services/solar-pumps",
      },
      {
        label: "Solar Power Plants",
        href: "/services/solar-power-plants",
      },
      {
        label: "Residential Solar",
        href: "/services/residential-solar",
      },
      {
        label: "Commercial & Industrial Solar",
        href: "/services/commercial-solar",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Our Services",
        href: "/services",
      },
      {
        label: "Consultation",
        href: "/contact",
      },
    ],
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
  {
    label: "Solar Calculator",
    href: "/#savings-calculator",
  },
];