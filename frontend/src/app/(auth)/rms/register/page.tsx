import type { Metadata } from "next";

import RMSRegister from "@/components/rms/register/RMSRegister";

export const metadata: Metadata = {
    title: "Create an Account | Pronto RMS",

    description:
        "Create your Pronto RMS account to monitor and manage your energy system anytime, anywhere.",
};

export default function RMSRegisterPage() {
    return <RMSRegister />;
}