"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    UserRound,
    Send,
    ArrowLeft,
    ArrowRight,
    LockKeyhole,
    Eye,
    EyeOff,
    Check,
    ShieldCheck,
    Monitor,
    Bell,
    ChartNoAxesColumnIncreasing,
    KeyRound,
    CheckCircle2,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";

import styles from "./ForgotPassword.module.css";

const steps = [
    "Verify Account",
    "Enter Code",
    "Reset Password",
];

const monitoringFeatures = [
    {
        title: "Real-time Monitoring",
        icon: Monitor,
    },
    {
        title: "Instant Alerts",
        icon: Bell,
    },
    {
        title: "System Performance",
        icon: ChartNoAxesColumnIncreasing,
    },
];

export default function ForgotPassword() {

    const [step, setStep] = useState(1);

    const [account, setAccount] = useState("");
    const [code, setCode] = useState("");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    // Frontend UI demonstration only.
    // Connect your backend APIs before production.

    const handleSendCode = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setError("");

        if (!account.trim()) {
            setError("Please enter your account details.");
            return;
        }

        setStep(2);
    };

    const handleVerifyCode = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setError("");

        if (!/^\d{6}$/.test(code)) {
            setError("Please enter a valid 6-digit code.");
            return;
        }

        // Demo navigation, not actual OTP verification.
        setStep(3);
    };

    const handleResetPassword = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setError("");

        if (password.length < 8) {
            setError(
                "Password must contain at least 8 characters."
            );
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // Demo state, not an actual password reset.
        setPassword("");
        setConfirmPassword("");
        setSuccess(true);
    };

    return (
        <main className={styles.page}>

            {/* Left Side Visual */}

            <aside className={styles.visualSection}>

                <div className={styles.visualBrand}>

                    <Link href="/">
                        <Image
                            src={getImagePath(
                                "/logos/pronto-logo.svg"
                            )}
                            alt="Pronto Solutions"
                            width={330}
                            height={100}
                            className={styles.logo}
                            priority
                        />
                    </Link>

                    <div className={styles.rmsBrand}>
                        <strong>RMS</strong>

                        <span
                            className={styles.brandDivider}
                        />

                        <span>
                            Remote
                            <br />
                            Monitoring System
                        </span>
                    </div>

                </div>

                <div className={styles.visualImageWrapper}>
                    <Image
                        src={getImagePath(
                            "/images/rms/rms-register.webp"
                        )}
                        alt="Pronto solar energy monitoring system"
                        fill
                        priority
                        sizes="(max-width: 900px) 100vw, 38vw"
                        className={styles.visualImage}
                    />
                </div>

                <div className={styles.monitoringFeatures}>

                    {monitoringFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={styles.monitoringFeature}
                            >
                                <Icon
                                    size={34}
                                    strokeWidth={1.7}
                                    aria-hidden="true"
                                />

                                <span>{feature.title}</span>
                            </div>
                        );
                    })}

                </div>

            </aside>

            {/* Right Side Content */}

            <section className={styles.contentSection}>

                {/* Mobile Logo */}

                <div className={styles.mobileBrand}>
                    <Link href="/">
                        <Image
                            src={getImagePath(
                                "/logos/pronto-logo.svg"
                            )}
                            alt="Pronto Solutions"
                            width={220}
                            height={70}
                        />
                    </Link>
                </div>

                {/* Page Heading */}

                <header className={styles.pageHeading}>

                    <h1>
                        Forgot <span>Password?</span>
                    </h1>

                    <div className={styles.headingLine} />

                    <p>
                        No worries! Enter your registered email,
                        username or logger ID to reset your password.
                    </p>

                </header>

                {/* Main Form Card */}

                <div className={styles.formCard}>

                    {!success ? (
                        <>

                            {/* Progress Steps */}

                            <div className={styles.stepper}>

                                {steps.map((title, index) => {

                                    const stepNumber = index + 1;

                                    const isActive =
                                        step === stepNumber;

                                    const isCompleted =
                                        step > stepNumber;

                                    return (
                                        <div
                                            key={title}
                                            className={styles.stepItem}
                                        >

                                            <div
                                                className={`
                                                    ${styles.step}
                                                    ${
                                                        isActive ||
                                                        isCompleted
                                                            ? styles.activeStep
                                                            : ""
                                                    }
                                                `}
                                                aria-current={
                                                    isActive
                                                        ? "step"
                                                        : undefined
                                                }
                                            >

                                                <span
                                                    className={
                                                        styles.stepNumber
                                                    }
                                                >
                                                    {isCompleted ? (
                                                        <Check size={20} />
                                                    ) : (
                                                        stepNumber
                                                    )}
                                                </span>

                                                <span
                                                    className={
                                                        styles.stepLabel
                                                    }
                                                >
                                                    {title}
                                                </span>

                                            </div>

                                            {index < steps.length - 1 && (
                                                <div
                                                    className={`
                                                        ${styles.stepLine}
                                                        ${
                                                            isCompleted
                                                                ? styles.completedLine
                                                                : ""
                                                        }
                                                    `}
                                                />
                                            )}

                                        </div>
                                    );
                                })}

                            </div>

                            {/* STEP 1: Verify Account */}

                            {step === 1 && (
                                <form
                                    className={styles.form}
                                    onSubmit={handleSendCode}
                                >

                                    <div className={styles.formHeading}>

                                        <h2>
                                            <span>Step 1:</span>{" "}
                                            Verify Your Account
                                        </h2>

                                        <p>
                                            Enter your registered email /
                                            username / logger ID.
                                        </p>

                                    </div>

                                    <div className={styles.inputGroup}>

                                        <UserRound
                                            size={23}
                                            className={styles.inputIcon}
                                        />

                                        <input
                                            type="text"
                                            placeholder="Email / Username / Logger ID"
                                            aria-label="Email, username or logger ID"
                                            autoComplete="username"
                                            value={account}
                                            onChange={(event) =>
                                                setAccount(event.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className={styles.primaryButton}
                                    >
                                        <Send size={22} />
                                        Send Verification Code
                                    </button>

                                </form>
                            )}

                            {/* STEP 2: Enter Verification Code */}

                            {step === 2 && (
                                <form
                                    className={styles.form}
                                    onSubmit={handleVerifyCode}
                                >

                                    <div className={styles.formHeading}>

                                        <h2>
                                            <span>Step 2:</span>{" "}
                                            Enter Verification Code
                                        </h2>

                                        <p>
                                            Enter the 6-digit verification
                                            code for your account.
                                        </p>

                                    </div>

                                    <div className={styles.accountPreview}>
                                        <ShieldCheck size={19} />
                                        <span>{account}</span>
                                    </div>

                                    <div className={styles.inputGroup}>

                                        <KeyRound
                                            size={22}
                                            className={styles.inputIcon}
                                        />

                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            autoComplete="one-time-code"
                                            placeholder="Enter 6-digit code"
                                            aria-label="Verification code"
                                            maxLength={6}
                                            value={code}
                                            onChange={(event) =>
                                                setCode(
                                                    event.target.value
                                                        .replace(/\D/g, "")
                                                )
                                            }
                                            required
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className={styles.primaryButton}
                                    >
                                        Verify Code
                                        <ArrowRight size={21} />
                                    </button>

                                    <div className={styles.formActions}>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setStep(1);
                                                setCode("");
                                                setError("");
                                            }}
                                        >
                                            <ArrowLeft size={16} />
                                            Change Account
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCode("");
                                                setError(
                                                    "Resend requires backend integration."
                                                );
                                            }}
                                        >
                                            Resend Code
                                        </button>

                                    </div>

                                </form>
                            )}

                            {/* STEP 3: Reset Password */}

                            {step === 3 && (
                                <form
                                    className={styles.form}
                                    onSubmit={handleResetPassword}
                                >

                                    <div className={styles.formHeading}>

                                        <h2>
                                            <span>Step 3:</span>{" "}
                                            Reset Your Password
                                        </h2>

                                        <p>
                                            Create a new secure password
                                            for your RMS account.
                                        </p>

                                    </div>

                                    {/* New Password */}

                                    <div className={styles.inputGroup}>

                                        <LockKeyhole
                                            size={22}
                                            className={styles.inputIcon}
                                        />

                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Enter new password"
                                            aria-label="New password"
                                            autoComplete="new-password"
                                            value={password}
                                            onChange={(event) =>
                                                setPassword(event.target.value)
                                            }
                                            required
                                        />

                                        <button
                                            type="button"
                                            className={styles.passwordToggle}
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                        >
                                            {showPassword ? (
                                                <Eye size={21} />
                                            ) : (
                                                <EyeOff size={21} />
                                            )}
                                        </button>

                                    </div>

                                    {/* Confirm Password */}

                                    <div className={styles.inputGroup}>

                                        <LockKeyhole
                                            size={22}
                                            className={styles.inputIcon}
                                        />

                                        <input
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Confirm new password"
                                            aria-label="Confirm new password"
                                            autoComplete="new-password"
                                            value={confirmPassword}
                                            onChange={(event) =>
                                                setConfirmPassword(
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />

                                        <button
                                            type="button"
                                            className={styles.passwordToggle}
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide confirm password"
                                                    : "Show confirm password"
                                            }
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                        >
                                            {showConfirmPassword ? (
                                                <Eye size={21} />
                                            ) : (
                                                <EyeOff size={21} />
                                            )}
                                        </button>

                                    </div>

                                    <p className={styles.passwordHint}>
                                        Use at least 8 characters for
                                        your new password.
                                    </p>

                                    <button
                                        type="submit"
                                        className={styles.primaryButton}
                                    >
                                        <ShieldCheck size={22} />
                                        Reset Password
                                    </button>

                                </form>
                            )}

                            {error && (
                                <p
                                    role="alert"
                                    className={styles.errorMessage}
                                >
                                    {error}
                                </p>
                            )}

                        </>
                    ) : (

                        /* Completion Screen */

                        <div className={styles.successContent}>

                            <div className={styles.successIcon}>
                                <CheckCircle2 size={48} />
                            </div>

                            <h2>Password Reset Preview</h2>

                            <p>
                                All steps are completed in this frontend
                                demo. Connect the backend to enable
                                actual password resets.
                            </p>

                            <Link
                                href="/rms"
                                className={styles.primaryButton}
                            >
                                Back to Sign In
                                <ArrowRight size={20} />
                            </Link>

                        </div>
                    )}

                </div>

                {/* Back to Login */}

                {!success && (
                    <Link
                        href="/rms"
                        className={styles.backToLogin}
                    >
                        <ArrowLeft size={21} />

                        <span>
                            Back to <strong>Sign In</strong>
                        </span>
                    </Link>
                )}

            </section>

        </main>
    );
}