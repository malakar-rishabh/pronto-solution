import Image from "next/image";
import Container from "@/components/common/Container";
import WhyChooseCard from "./WhyChooseCard";

import {
    whyChooseBenefits,
    whyChooseContent,
} from "@/data/why-choose.data";

import { getImagePath } from "@/utils/getImagePath";

export default function WhyChooseSection() {
    return (
        <section
            id="why-choose"
            className="why-choose-section"
            aria-labelledby="why-choose-heading"
        >
            <Container>
                <div className="why-choose-grid">

                    {/* Left Side Content */}
                    <div className="why-choose-content">

                        <div className="why-choose-eyebrow">
                            <span />
                            {whyChooseContent.eyebrow}
                        </div>

                        <h2 id="why-choose-heading">
                            {whyChooseContent.title}

                            <span>
                                {whyChooseContent.highlightedTitle}
                            </span>
                        </h2>

                        <p className="why-choose-description">
                            {whyChooseContent.description}
                        </p>

                        {/* Benefit Cards */}
                        <div className="why-choose-cards">
                            {whyChooseBenefits.map((benefit) => (
                                <WhyChooseCard
                                    key={benefit.id}
                                    benefit={benefit}
                                />
                            ))}
                        </div>

                    </div>

                    {/* Right Side Image */}
                    <div className="why-choose-visual">

                        <div className="why-choose-image-wrapper">
                            <Image
                                src={getImagePath("/images/why-choose/Pronto-Powering-the-Future.png")}
                                alt="Pronto solar energy engineer"
                                fill
                                className="why-choose-image"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>

                        <div
                            className="why-choose-decoration-top"
                            aria-hidden="true"
                        />

                        <div
                            className="why-choose-decoration-bottom"
                            aria-hidden="true"
                        />

                    </div>

                </div>
            </Container>
        </section>
    );
}