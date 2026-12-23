
export type ProjectCategory =
    | "Residential"
    | "Commercial"
    | "Energy Storage"
    | "Street Lighting"
    | "Hybrid Solar";

export interface Project {
    id: number;
    title: string;
    category: ProjectCategory;
    location: string;
    capacity: string;
    image: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Home Solar Installation",
        category: "Residential",
        location: "Dehradun, Uttarakhand",
        capacity: "5 kW",
        image: "/images/projects/residential-solar.png",
    },
    {
        id: 2,
        title: "Industrial Power Solution",
        category: "Commercial",
        location: "Noida, Uttar Pradesh",
        capacity: "250 kW",
        image: "/images/projects/industrial-solar.png",
    },
    {
        id: 3,
        title: "Battery Backup System",
        category: "Energy Storage",
        location: "Kochi, Kerala",
        capacity: "100 kWh",
        image: "/images/projects/battery-backup.png",
    },
    {
        id: 4,
        title: "Commercial Solar Installation",
        category: "Commercial",
        location: "Indore, Madhya Pradesh",
        capacity: "100 kW",
        image: "/images/projects/commercial-solar.png",
    },
    {
        id: 5,
        title: "Solar Street Lighting",
        category: "Street Lighting",
        location: "Jaipur, Rajasthan",
        capacity: "50 Lights",
        image: "/images/projects/solar-street-light.png",
    },
    {
        id: 6,
        title: "Hybrid Solar Power System",
        category: "Hybrid Solar",
        location: "New Delhi, Delhi",
        capacity: "10 kW",
        image: "/images/projects/hybrid-solar.png",
    },
];
