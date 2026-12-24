  import Image from "next/image";
import Link from "next/link";
import { getImagePath } from "@/utils/getImagePath";

import {
  BatteryCharging,
  Activity,
  Sun,
  LampFloor,
  House,
  Factory,
  ArrowRight,
} from "lucide-react";

import type { Service } from "@/types/service.types";

const icons = {
  battery: BatteryCharging,
  inverter: Activity,
  solar: Sun,
  streetlight: LampFloor,
  home: House,
  factory: Factory,
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({
  service,
}: ServiceCardProps) {
  const Icon = icons[service.icon];

  return (
    <article className="service-card">
      <Link
        href={service.href ?? `/services/${service.slug}`}
        className="service-card-link"
        aria-label={`Explore ${service.title}`}
      >
        {/* Service Image */}
        <div className="service-image-wrapper">
          <Image
            src={getImagePath(service.image)}
            alt={service.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="service-image"
          />
        </div>

        {/* Service Content */}
        <div className="service-card-content">
          <div className="service-icon">
            <Icon size={30} strokeWidth={1.8} />
          </div>

          <div className="service-card-info">
            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <span className="explore-link">
              Explore More
              <ArrowRight size={18} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
