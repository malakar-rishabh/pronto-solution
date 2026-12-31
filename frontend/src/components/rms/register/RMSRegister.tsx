"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    Mail,
    Send,
    UserRound,
    ArrowRight,
    ArrowLeft,
    Monitor,
    Bell,
    ChartNoAxesColumnIncreasing,
    LockKeyhole,
    Eye,
    EyeOff,
    Check,
    ShieldCheck,
    UserRoundPlus,
} from "lucide-react";

import { FaAndroid } from "react-icons/fa";

import { getImagePath } from "@/utils/getImagePath";

import styles from "./RMSRegister.module.css";

const registrationSteps = [
    "Verify Email",
    "Enter Code",
    "Create Account",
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

export default function RMSRegister() {

    const [step, setStep] = useState(1);

    const [email, setEmail] = useState("");
    const [verificationCode, setVerificationCode] = useState("");
    const [fullName, setFullName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");

    const androidAppUrl =
        process.env.NEXT_PUBLIC_RMS_ANDROID_APP_URL;

    // Step 1: Send Verification Code

    const handleSendCode = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        // Connect send verification code API here.
        // Frontend preview only.

        setMessage("");
        setStep(2);
    };

    // Step 2: Verify Code

    const handleVerifyCode = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!/^\d{6}$/.test(verificationCode)) {
            setMessage("Please enter a valid 6-digit code.");
            return;
        }

        // Connect verification API here.
        // This currently checks the format only.

        setMessage("");
        setStep(3);
    };

    // Step 3: Create Account

    const handleCreateAccount = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        // Connect registration API here.

        setMessage(
            "Registration API is not connected yet."
        );
    };

    const goBack = () => {
        setMessage("");
        setStep((previous) => Math.max(1, previous - 1));
    };

    return (
        <main className={`${styles.page} ${styles.compactStep}`}>

            {/* Left Side Branding and Image */}

            <aside className={styles.visualSection}>

                <Image
                    src={getImagePath("/images/rms/rms-register.webp")}
                    alt="Pronto solar energy remote monitoring system"
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 38vw"
                    className={styles.visualImage}
                />

                <div className={styles.visualOverlay} />

                {/* Pronto Branding */}

                <div className={styles.brand}>

                    <Link href="/" aria-label="Pronto Home">
                        <Image
                            src={getImagePath("/logos/pronto-logo.svg")}
                            alt="Pronto Solutions"
                            width={320}
                            height={100}
                            priority
                            className={styles.logo}
                        />
                    </Link>

                    <div className={styles.brandLine} />

                    <div className={styles.rmsBrand}>

                        <strong>RMS</strong>

                        <span className={styles.brandDivider} />

                        <span className={styles.rmsName}>
                            Remote
                            <br />
                            Monitoring System
                        </span>

                    </div>

                </div>

                {/* Bottom Monitoring Features */}

                <div className={styles.monitoringFeatures}>

                    {monitoringFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={styles.monitoringFeature}
                            >
                                <Icon
                                    size={36}
                                    strokeWidth={1.7}
                                    aria-hidden="true"
                                />

                                <span>{feature.title}</span>
                            </div>
                        );
                    })}

                </div>

            </aside>

            {/* Right Side Registration */}

            <section className={styles.registrationSection}>

                {/* Mobile Logo */}

                <div className={styles.mobileBrand}>
                    <Link href="/">
                        <Image
                            src={getImagePath("/logos/pronto-logo.svg")}
                            alt="Pronto Solutions"
                            width={230}
                            height={75}
                        />
                    </Link>
                </div>

                {/* Page Heading */}

                <div className={styles.pageHeading}>

                    <h1>
                        Create an <span>Account</span>
                    </h1>

                    <div className={styles.headingLine} />

                    <p>
                        Register for RMS to monitor and manage
                        your energy system easily.
                    </p>

                </div>

                {/* Registration Card */}

                <div className={styles.registrationCard}>

                    {/* Registration Stepper */}

                    <div
                        className={styles.stepper}
                        aria-label="Registration progress"
                    >

                        {registrationSteps.map((label, index) => {

                            const stepNumber = index + 1;
                            const isActive = step === stepNumber;
                            const isCompleted = step > stepNumber;

                            return (
                                <div
                                    key={label}
                                    className={styles.stepItem}
                                    aria-current={isActive ? "step" : undefined}
                                >

                                    <div
                                        className={`${styles.stepCircle}
                                            ${isActive ? styles.activeCircle : ""}
                                            ${isCompleted ? styles.completedCircle : ""}
                                        `}
                                    >
                                        {isCompleted ? (
                                            <Check size={20} />
                                        ) : (
                                            stepNumber
                                        )}
                                    </div>

                                    <span
                                        className={`${styles.stepLabel}
                                            ${isActive || isCompleted
                                                ? styles.activeLabel
                                                : ""}
                                        `}
                                    >
                                        {label}
                                    </span>

                                    {index < registrationSteps.length - 1 && (
                                        <div
                                            className={`${styles.stepLine}
                                                ${isCompleted
                                                    ? styles.completedLine
                                                    : ""}
                                            `}
                                        />
                                    )}

                                </div>
                            );
                        })}

                    </div>

                    {/* STEP 1: Verify Email */}

                    {step === 1 && (

                        <form
                            className={styles.form}
                            onSubmit={handleSendCode}
                        >

                            <div className={styles.formHeading}>

                                <h2>
                                    <span>Step 1:</span> Verify Your Email
                                </h2>

                                <p>
                                    Enter your email ID to receive
                                    a verification code.
                                </p>

                            </div>

                            <div className={styles.inputGroup}>

                                <Mail size={27} />

                                <input
                                    type="email"
                                    placeholder="Enter your email ID"
                                    aria-label="Email address"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className={styles.primaryButton}
                            >
                                <Send size={27} />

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
                                    <span>Step 2:</span> Enter Verification Code
                                </h2>

                                <p>
                                    Enter the 6-digit verification code
                                    for your email address.
                                </p>

                                <strong className={styles.emailAddress}>
                                    {email}
                                </strong>

                            </div>

                            <div className={styles.inputGroup}>

                                <ShieldCheck size={26} />

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    placeholder="Enter 6-digit code"
                                    aria-label="Verification code"
                                    maxLength={6}
                                    pattern="[0-9]{6}"
                                    value={verificationCode}
                                    onChange={(event) =>
                                        setVerificationCode(
                                            event.target.value.replace(/\D/g, "")
                                        )
                                    }
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className={styles.primaryButton}
                            >
                                <ShieldCheck size={25} />

                                Verify Code
                            </button>

                            <div className={styles.secondaryActions}>

                                <button
                                    type="button"
                                    onClick={goBack}
                                >
                                    <ArrowLeft size={17} />

                                    Change Email
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        // Connect resend code API here.
                                        setMessage(
                                            "Resend code API is not connected yet."
                                        );
                                    }}
                                >
                                    Resend Code
                                </button>

                            </div>

                        </form>

                    )}

                    {/* STEP 3: Create Account */}

                    {step === 3 && (

                        <form
                            className={styles.form}
                            onSubmit={handleCreateAccount}
                        >

                            <div className={styles.formHeading}>

                                <h2>
                                    <span>Step 3:</span> Create Your Account
                                </h2>

                                <p>
                                    Enter your details to complete
                                    your RMS registration.
                                </p>

                            </div>

                            {/* Full Name */}

                            <div className={styles.inputGroup}>

                                <UserRound size={25} />

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    aria-label="Full name"
                                    autoComplete="name"
                                    value={fullName}
                                    onChange={(event) =>
                                        setFullName(event.target.value)
                                    }
                                    required
                                />

                            </div>

                            {/* Email */}

                            <div className={styles.inputGroup}>

                                <Mail size={25} />

                                <input
                                    type="email"
                                    aria-label="Email address"
                                    value={email}
                                    readOnly
                                />

                            </div>

                            {/* Password */}

                            <div className={styles.inputGroup}>

                                <LockKeyhole size={25} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create password"
                                    aria-label="Create password"
                                    autoComplete="new-password"
                                    minLength={8}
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

                                <LockKeyhole size={25} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Confirm password"
                                    aria-label="Confirm password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    value={confirmPassword}
                                    onChange={(event) =>
                                        setConfirmPassword(event.target.value)
                                    }
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className={styles.primaryButton}
                            >
                                <UserRoundPlus size={25} />

                                Create Account
                            </button>

                            <div className={styles.secondaryActions}>
                                <button
                                    type="button"
                                    onClick={goBack}
                                >
                                    <ArrowLeft size={17} />

                                    Back
                                </button>
                            </div>

                        </form>

                    )}

                    {message && (
                        <p
                            className={styles.message}
                            role="status"
                        >
                            {message}
                        </p>
                    )}

                </div>

                {/* Bottom Actions */}

                <div className={styles.bottomActions}>

                    {/* Already Registered */}

                    <div className={styles.signInSection}>

                        <UserRound
                            size={44}
                            strokeWidth={1.5}
                        />

                        <div>
                            <p>Already registered?</p>

                            <Link href="/rms">
                                Sign In

                                <ArrowRight size={20} />
                            </Link>
                        </div>

                    </div>

                    <div className={styles.bottomDivider} />

                    {/* Android App */}

                    {androidAppUrl ? (

                        <a
                            href={androidAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.androidLink}
                        >
                            <FaAndroid size={38} />

                            <span>Get the Android App</span>

                            <ArrowRight size={22} />
                        </a>

                    ) : (

                        <div className={styles.androidLink}>
                            <FaAndroid size={38} />

                            <span>Android App Coming Soon</span>
                        </div>

                    )}

                </div>

            </section>

        </main>
    );
}