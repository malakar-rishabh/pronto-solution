
"use client";

import { useState } from "react";
import Image from "next/image";

import {
    ShieldCheck,
    UsersRound,
    Building2,
    MapPin,
    Pause,
    Play,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";
import { projects } from "@/data/projects.data";

import ProjectCard from "./ProjectCard";

import styles from "./CompletedProjects.module.css";

const statistics = [
    {
        id: 1,
        icon: ShieldCheck,
        value: "100+",
        label: "Projects Completed",
    },
    {
        id: 2,
        icon: UsersRound,
        value: "500+",
        label: "Happy Customers",
    },
    {
        id: 3,
        icon: Building2,
        value: "50+ MW",
        label: "Total Capacity Deployed",
    },
    {
        id: 4,
        icon: MapPin,
        value: "Across",
        label: "Multiple Locations",
    },
];

export default function CompletedProjectsSection() {
    const [isPaused, setIsPaused] = useState(false);

    return (
        <section
            id="completed-projects"
            className={styles.section}
            aria-labelledby="completed-projects-title"
        >
            {/* Background Brand Watermark */}

            <div
                className={styles.brandWatermark}
                aria-hidden="true"
            >
                <Image
                    src={getImagePath("/logos/pronto-icon.svg")}
                    alt=""
                    width={320}
                    height={320}
                />
            </div>

            <Container className={styles.container}>

                {/* Section Header */}

                <div className={styles.sectionHeader}>
                    <div className={styles.headingContent}>

                        <div className={styles.eyebrow}>
                            <span className={styles.brandMarks}>
                                <i />
                                <i />
                            </span>

                            <span>Our Completed Projects</span>

                            <span className={styles.eyebrowLine} />
                        </div>

                        <h2
                            id="completed-projects-title"
                            className={styles.heading}
                        >
                            Real Projects.{" "}
                            <span>Measurable Impact.</span>
                        </h2>

                        <p className={styles.description}>
                            Explore some of our successful
                            installations and power solutions
                            that are already creating value for
                            homes, businesses, and industries.
                        </p>
                    </div>

                    {/* Project Statistics */}

                    <div className={styles.statisticsGrid}>
                        {statistics.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.id}
                                    className={styles.statCard}
                                >
                                    <Icon size={32} strokeWidth={1.8} />

                                    <strong>{stat.value}</strong>

                                    <span>{stat.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Infinite Projects Carousel */}

                <div className={styles.carouselWrapper}>
                    <div
                        className={`${styles.carouselViewport} ${isPaused ? styles.paused : ""
                            }`}
                    >
                        <div className={styles.carouselTrack}>

                            {/* Original Project Cards */}

                            <div className={styles.carouselGroup}>
                                {projects.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        project={project}
                                    />
                                ))}
                            </div>

                            {/* Duplicate Cards for Seamless Loop */}

                            <div
                                className={styles.carouselGroup}
                                aria-hidden="true"
                            >
                                {projects.map((project) => (
                                    <ProjectCard
                                        key={`duplicate-${project.id}`}
                                        project={project}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Small Animation Control */}

                    {/* <div className={styles.carouselControls}>
                        <button
                            type="button"
                            className={styles.pauseButton}
                            aria-label={
                                isPaused
                                    ? "Play project carousel"
                                    : "Pause project carousel"
                            }
                            onClick={() =>
                                setIsPaused((previous) => !previous)
                            }
                        >
                            {isPaused ? (
                                <Play size={15} />
                            ) : (
                                <Pause size={15} />
                            )}

                            <span>
                                {isPaused ? "Play" : "Pause"}
                            </span>
                        </button>
                    </div> */}
                </div>
            </Container>

            {/* Decorative Bottom Wave */}

            <div
                className={styles.bottomWave}
                aria-hidden="true"
            >
                <svg
                    viewBox="0 0 1440 110"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="projectWaveGradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                        >
                            <stop
                                offset="0%"
                                stopColor="#64bf42"
                            />

                            <stop
                                offset="65%"
                                stopColor="#edf7ef"
                            />

                            <stop
                                offset="100%"
                                stopColor="#ffffff"
                            />
                        </linearGradient>
                    </defs>

                    <path
                        d="M0,0 C420,150 970,120 1440,0 L1440,110 L0,110 Z"
                        fill="#e1f2e5"
                    />

                    <path
                        d="M0,30 C430,180 1000,130 1440,30 L1440,110 L0,110 Z"
                        fill="url(#projectWaveGradient)"
                    />

                    <path
                        d="M1080,110 Q1280,65 1440,30"
                        fill="none"
                        stroke="#ed001b"
                        strokeWidth="7"
                    />
                </svg>
            </div>
        </section>
    );
}
