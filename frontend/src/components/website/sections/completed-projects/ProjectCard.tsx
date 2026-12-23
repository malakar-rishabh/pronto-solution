
import Image from "next/image";

import {
  House,
  Factory,
  Layers,
  MapPin,
  Zap,
  Sun,
  Lightbulb,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";
import type { Project } from "@/data/projects.data";

import styles from "./CompletedProjects.module.css";

interface ProjectCardProps {
  project: Project;
}

const categoryIcons = {
  Residential: House,
  Commercial: Factory,
  "Energy Storage": Layers,
  "Street Lighting": Lightbulb,
  "Hybrid Solar": Sun,
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const CategoryIcon =
    categoryIcons[project.category];

  return (
    <article className={styles.projectCard}>
      {/* Project Image */}

      <div className={styles.imageWrapper}>
        <Image
          src={getImagePath(project.image)}
          alt={project.title}
          fill
          sizes="(max-width: 600px) 90vw,
                 (max-width: 1024px) 45vw,
                 33vw"
          className={styles.projectImage}
        />

        {/* Category Label */}

        <div className={styles.categoryBadge}>
          <CategoryIcon size={17} />

          <span>{project.category}</span>
        </div>
      </div>

      {/* Project Information */}

      <div className={styles.cardContent}>
        <div className={styles.projectDetails}>
          <h3>{project.title}</h3>

          <div className={styles.location}>
            <MapPin size={18} />

            <span>{project.location}</span>
          </div>
        </div>

        {/* Project Capacity */}

        <div className={styles.capacity}>
          <Zap size={20} />

          <strong>{project.capacity}</strong>
        </div>
      </div>

      {/* Pronto Red Corner Branding */}

      <div
        className={styles.cardCorner}
        aria-hidden="true"
      />
    </article>
  );
}
