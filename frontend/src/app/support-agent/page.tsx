import SupportDashboard from "@/components/website/chatbot/SupportDashboard";

export const metadata = {
    title: "Customer Care Dashboard | Pronto Solutions",
    description: "Pronto Solutions live customer support.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function SupportAgentPage() {
    return <SupportDashboard />;
}