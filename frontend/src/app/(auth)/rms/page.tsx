import type { Metadata } from "next";

import RMSLogin from "@/components/rms/login/RMSLogin";

export const metadata: Metadata = {
    title: "RMS Login | Pronto Solutions",

    description:
        "Monitor and manage your Pronto energy system with our Remote Monitoring System.",
};

export default function RMSPage() {
    return <RMSLogin />;
}