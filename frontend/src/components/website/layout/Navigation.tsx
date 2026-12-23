
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { navigation } from "@/data/navigation.data";

export default function Navigation() {
  const pathname = usePathname();

  const [activeHash, setActiveHash] = useState("");
  const [activeLabel, setActiveLabel] = useState("");

  // Detect URL hash changes
  useEffect(() => {
    const updateNavigation = () => {
      setActiveHash(window.location.hash);
      setActiveLabel("");
    };

    updateNavigation();

    window.addEventListener(
      "hashchange",
      updateNavigation
    );

    window.addEventListener(
      "popstate",
      updateNavigation
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        updateNavigation
      );

      window.removeEventListener(
        "popstate",
        updateNavigation
      );
    };
  }, [pathname]);

  // Determine the active navigation item
  const getActiveLabel = () => {
    if (activeLabel) {
      return activeLabel;
    }

    if (pathname === "/") {
      if (activeHash === "#savings-calculator") {
        return "Solar Calculator";
      }

      if (activeHash === "#solutions") {
        return "Products";
      }

      return "Home";
    }

    // Match main navigation pages
    const exactMatch = navigation.find(
      (item) => item.href === pathname
    );

    if (exactMatch) {
      return exactMatch.label;
    }

    // Match dropdown pages
    const parentMatch = navigation.find(
      (item) =>
        item.children?.some(
          (child) => child.href === pathname
        )
    );

    return parentMatch?.label ?? "";
  };

  const currentActive = getActiveLabel();

  return (
    <nav className="desktop-navigation">
      {navigation.map((item) => (
        <div
          key={item.label}
          className="nav-item"
        >
          <Link
            href={item.href}
            className={`nav-link ${
              currentActive === item.label
                ? "active"
                : ""
            }`}
            onClick={() => {
              setActiveLabel(item.label);

              const hash = item.href.split("#")[1];

              setActiveHash(
                hash ? `#${hash}` : ""
              );
            }}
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
                  onClick={() =>
                    setActiveLabel(item.label)
                  }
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
