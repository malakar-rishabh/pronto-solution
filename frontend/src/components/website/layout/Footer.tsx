import Link from "next/link";
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";

export default function Footer() {
    return (
        <footer className="site-footer">
            <Container>
                <div className="footer-content">
                    <div className="footer-brand">
                        <Logo />

                        <p>
                            Powering a smarter and sustainable future
                            with reliable renewable energy solutions.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <Link href="/">Home</Link>
                        <Link href="/about">About Us</Link>
                        <Link href="/services">Our Services</Link>
                        <Link href="/contact">Contact Us</Link>
                    </div>

                    <div className="footer-links">
                        <h3>Our Solutions</h3>

                        <Link href="/services/lithium-batteries">
                            Lithium Batteries
                        </Link>

                        <Link href="/services/solar-inverters">
                            Solar Inverters
                        </Link>

                        <Link href="/services/residential-solar">
                            Residential Solar
                        </Link>

                        <Link href="/services/commercial-solar">
                            Commercial Solar
                        </Link>
                    </div>

                    <div className="footer-links">
                        <h3>Let's Connect</h3>

                        <p>
                            Find the right energy solution for your
                            home or business.
                        </p>

                        <Link
                            href="/contact"
                            className="btn btn-primary"
                        >
                            Contact Our Team
                        </Link>
                    </div>
                </div>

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