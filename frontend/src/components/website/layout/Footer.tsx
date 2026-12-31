"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";

import { Plus, Minus } from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";

const socialLinks = [
    {
        name: "Facebook",
        href: "https://www.facebook.com/p/Pronto-Solution-61557571292733/",
        icon: FaFacebookF,
        className: "facebook",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/pronto_solution/",
        icon: FaInstagram,
        className: "instagram",
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@PRONTOSOLUTION",
        icon: FaYoutube,
        className: "youtube",
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/prontosolution/home/",
        icon: FaLinkedinIn,
        className: "linkedin",
    },
];

const footerMenus = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about" },
            { name: "Our Services", href: "/services" },
            { name: "Contact Us", href: "/contact" },
        ],
    },
    {
        title: "Our Solutions",
        links: [
            {
                name: "Lithium Batteries",
                href: "/services/lithium-batteries",
            },
            {
                name: "Solar Inverters",
                href: "/services/solar-inverters",
            },
            {
                name: "Residential Solar",
                href: "/services/residential-solar",
            },
            {
                name: "Commercial Solar",
                href: "/services/commercial-solar",
            },
        ],
    },
]; 

export default function Footer() {
    const [activeMenu, setActiveMenu] =
        useState<number | null>(null);

    const toggleMenu = (index: number) => {
        setActiveMenu((previous) =>
            previous === index ? null : index
        );
    };

    return (
        <footer className="site-footer">
            <Container>

                <div className="footer-content">

                    {/* Brand */}

                    {/* <div className="footer-brand">

                        <div className="footer-logo">
                            <Logo />
                        </div>

                        <h3 className="footer-mobile-about">
                            About Pronto
                        </h3>

                        <p>
                            Powering a smarter and sustainable future
                            with reliable renewable energy solutions.
                        </p>

                    </div> */}

                    {/* Footer Navigation */}

                    {footerMenus.map((menu, index) => {
                        const isOpen = activeMenu === index;

                        return (
                            <div
                                key={menu.title}
                                className="footer-links footer-menu"
                            >
                                {/* Desktop Heading */}

                                <h3 className="footer-desktop-heading">
                                    {menu.title}
                                </h3>

                                {/* Mobile Accordion */}

                                <button
                                    type="button"
                                    className="footer-accordion-button"
                                    onClick={() => toggleMenu(index)}
                                    aria-expanded={isOpen}
                                    aria-controls={`footer-menu-${index}`}
                                >
                                    <span>{menu.title}</span>

                                    {isOpen ? (
                                        <Minus size={18} />
                                    ) : (
                                        <Plus size={18} />
                                    )}
                                </button>

                                <div
                                    id={`footer-menu-${index}`}
                                    className={`footer-menu-content ${isOpen ? "footer-menu-open" : ""
                                        }`}
                                >
                                    {menu.links.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>

                            </div>
                        );
                    })}

                    {/* Let's Connect */}

                    <div className="footer-links footer-connect">

                        <h3>Let&apos;s Connect</h3>

                        <div className="footer-social-section">

                            <div className="footer-social-links">

                                {socialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Follow us on ${social.name}`}
                                            title={social.name}
                                            className={`footer-social-icon ${social.className}`}
                                        >
                                            <Icon size={19} />
                                        </a>
                                    );
                                })}

                            </div>

                        </div>

                        <p className="footer-connect-description">
                            Find the right energy solution for your
                            home or business.
                        </p>

                        <Link
                            href="/contact"
                            className="btn btn-primary footer-contact-button"
                        >
                            Contact Our Team
                        </Link>

                    </div>

                </div>

                {/* Footer Bottom */}

                <div className="footer-bottom">

                    <p>
                        © 2026 Pronto Solutions. All rights reserved.
                    </p>

                    <div>
                        <Link href="/privacy-policy">
                            Privacy Policy
                        </Link>

                        <Link href="/terms-and-conditions">
                            Terms & Conditions
                        </Link>
                    </div>

                </div>

            </Container>
        </footer>
    );
}