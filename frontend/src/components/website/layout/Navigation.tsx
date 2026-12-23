"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation.data";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="desktop-navigation" aria-label="Main navigation">
      {navigation.map((item) => (
        <div className="nav-item" key={item.label}>
          <Link
            href={item.href}
            className={`nav-link ${
              pathname === item.href ? "active" : ""
            }`}
          >
            {item.label}

            {item.children && (
              <ChevronDown size={14} />
            )}
          </Link>

          {item.children && (
            <div className="nav-dropdown">
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}