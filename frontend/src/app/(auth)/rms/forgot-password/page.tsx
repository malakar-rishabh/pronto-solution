import type { Metadata } from "next";

import ForgotPassword from "@/components/rms/forgot-password/ForgotPassword";

export const metadata: Metadata = {
    title: "Forgot Password | Pronto RMS",
    description: "Reset your Pronto RMS account password.",
};

export default function ForgotPasswordPage() {
    return <ForgotPassword />;
}