export const contactDetails = {
    phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    address: "Khandwa (MP), India",
    mapUrl:
        "https://www.google.com/maps/place/Pronto+Renewable+Energy+Pvt+Ltd/@28.621621,77.391001,17z/data=!4m14!1m7!3m6!1s0x390cef07dd205f2b:0x4150a1ef7fdd72c0!2sPronto+Renewable+Energy+Pvt+Ltd!8m2!3d28.621621!4d77.391001!16s%2Fg%2F11s4d2k57m!3m5!1s0x390cef07dd205f2b:0x4150a1ef7fdd72c0!8m2!3d28.621621!4d77.391001!16s%2Fg%2F11s4d2k57m?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
};

export const contactMethods = [
    {
        id: 1,
        title: "Call Us",
        description: "Talk to our expert team.",
        buttonText: "Call Now",
        icon: "phone",
        href: contactDetails.phone
            ? `tel:${contactDetails.phone}`
            : "",
    },
    {
        id: 2,
        title: "WhatsApp",
        description: "Quick Support",
        buttonText: "Chat Now",
        icon: "whatsapp",
        href: contactDetails.whatsapp
            ? `https://wa.me/${contactDetails.whatsapp.replace(/\D/g, "")}`
            : "",
    },
    {
        id: 3,
        title: "Email Us",
        description: "Send us your query anytime.",
        buttonText: "Send Email",
        icon: "email",
        href: contactDetails.email
            ? `mailto:${contactDetails.email}`
            : "",
    },
    {
        id: 4,
        title: "Visit Our Office",
        description: contactDetails.address,
        buttonText: "View on Map",
        icon: "location",
        href: contactDetails.mapUrl,
    },
] as const;

export const contactFeatures = [
    {
        id: 1,
        title: "Quick Response",
        description: "From Pronto Solutions",
        icon: "headset",
    },
    {
        id: 2,
        title: "Expert Guidance",
        description: "From Pronto Solutions",
        icon: "handshake",
    },
    {
        id: 3,
        title: "Reliable Support",
        description: "From Pronto Solutions",
        icon: "shield",
    },
] as const;

export type ContactMethod =
    (typeof contactMethods)[number];