"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    UserRound,
    LockKeyhole,
    Eye,
    EyeOff,
    LogIn,
    UserRoundPlus,
    Monitor,
    Bell,
    ChartNoAxesColumnIncreasing,
    Wifi,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";

import styles from "./RMSLogin.module.css";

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

export default function RMSLogin() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [message, setMessage] = useState("");

    const handleLogin = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Connect your RMS authentication API here.

        setMessage(
            "RMS authentication is not connected yet."
        );
    };

    return (
        <main className={styles.page}>

            {/* Background Decorations */}

            <div
                className={styles.decorationTop}
                aria-hidden="true"
            />

            <div
                className={styles.decorationBottom}
                aria-hidden="true"
            />

            <div className={styles.loginCard}>

                {/* Left Side Visual */}

                <div className={styles.visualSection}>

                    <Image
                        src={getImagePath("/images/rms/remote.jpg")}
                        alt="Solar power system with remote monitoring dashboard"
                        fill
                        priority
                        sizes="(max-width: 900px) 100vw, 45vw"
                        className={styles.visualImage}
                    />

                    <div className={styles.visualOverlay} />

                    <div
                        className={styles.greenDecoration}
                        aria-hidden="true"
                    />

                    <div className={styles.wifiIcon}>
                        <Wifi
                            size={85}
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Monitoring Features */}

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
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />

                                    <span>{feature.title}</span>
                                </div>
                            );
                        })}

                    </div>

                </div>

                {/* Right Side Login Form */}

                <div className={styles.formSection}>

                    {/* Pronto Logo */}

                    <div className={styles.brand}>

                        <Link href="/" aria-label="Pronto Home">
                            <Image
                                src={getImagePath("/logos/pronto-logo.svg")}
                                alt="Pronto - Powering the Future"
                                width={290}
                                height={85}
                                priority
                                className={styles.logo}
                            />
                        </Link>

                        <div className={styles.brandLine} />

                    </div>

                    {/* RMS Branding */}

                    <div className={styles.rmsBrand}>

                        <strong>RMS</strong>

                        <span className={styles.brandDivider} />

                        <span className={styles.rmsFullName}>
                            Remote Monitoring System
                        </span>

                    </div>

                    {/* Login Heading */}

                    <div className={styles.formHeading}>

                        <h1>Login to RMS</h1>

                        <p>
                            Monitor and manage your energy system
                            anytime, anywhere.
                        </p>

                    </div>

                    <form
                        onSubmit={handleLogin}
                        className={styles.form}
                    >

                        {/* Username */}

                        <div className={styles.inputGroup}>

                            <UserRound
                                size={24}
                                className={styles.inputIcon}
                                aria-hidden="true"
                            />

                            <input
                                type="text"
                                name="identifier"
                                placeholder="Email / Username / Logger ID"
                                aria-label="Email, Username or Logger ID"
                                autoComplete="username"
                                value={identifier}
                                onChange={(event) =>
                                    setIdentifier(event.target.value)
                                }
                                required
                            />

                        </div>

                        {/* Password */}

                        <div className={styles.inputGroup}>

                            <LockKeyhole
                                size={24}
                                className={styles.inputIcon}
                                aria-hidden="true"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                aria-label="Password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                            />

                            <button
                                type="button"
                                className={styles.passwordToggle}
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >
                                {showPassword ? (
                                    <Eye size={22} />
                                ) : (
                                    <EyeOff size={22} />
                                )}
                            </button>

                        </div>

                        {/* Remember Me and Forgot Password */}

                        <div className={styles.formOptions}>

                            <label className={styles.rememberMe}>

                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(event) =>
                                        setRememberMe(event.target.checked)
                                    }
                                />

                                <span>Remember me</span>

                            </label>

                            <Link
                                href="/rms/forgot-password"
                                className={styles.forgotPassword}
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        {/* Login Button */}

                        <button
                            type="submit"
                            className={styles.loginButton}
                        >
                            <LogIn size={26} />

                            Login
                        </button>

                        {message && (
                            <p
                                className={styles.formMessage}
                                role="status"
                            >
                                {message}
                            </p>
                        )}

                    </form>

                    {/* Divider */}

                    <div className={styles.divider}>
                        <span />
                        <p>or</p>
                        <span />
                    </div>

                    {/* Create Account */}

                    <Link
                        href="/rms/register"
                        className={styles.registerButton}
                    >
                        <UserRoundPlus size={25} />

                        Create an Account
                    </Link>

                </div>

            </div>

        </main>
    );
}