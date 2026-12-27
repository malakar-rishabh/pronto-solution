"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { navigation } from "@/data/navigation.data";

// Remove trailing slashes
function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

// Match normal and nested routes
function isRouteActive(pathname: string, href: string) {
  if (!href || href.includes("#")) {
    return false;
  }

  const currentPath = normalizePath(pathname);
  const targetPath = normalizePath(href);

  if (targetPath === "/") {
    return currentPath === "/";
  }

  return (
    currentPath === targetPath ||
    currentPath.startsWith(`${targetPath}/`)
  );
}

export default function Navigation() {
  const pathname = usePathname();

  const [activeHash, setActiveHash] = useState("");

  const currentPath = normalizePath(pathname);

  // Detect URL hash changes
  useEffect(() => {
    const updateNavigation = () => {
      setActiveHash(window.location.hash);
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

  // Determine active navigation tab
  const getActiveLabel = () => {
    // Home page and section navigation
    if (currentPath === "/") {
      if (activeHash === "#savings-calculator") {
        return "Solar Calculator";
      }

      if (activeHash === "#solutions") {
        return "Products";
      }

      return "Home";
    }

    // Match exact main navigation pages
    const exactMatch = navigation.find(
      (item) =>
        !item.href.includes("#") &&
        normalizePath(item.href) === currentPath
    );

    if (exactMatch) {
      return exactMatch.label;
    }

    // Match dropdown pages and nested product routes
    const parentMatch = navigation.find(
      (item) =>
        item.children?.some((child) =>
          isRouteActive(currentPath, child.href)
        )
    );

    if (parentMatch) {
      return parentMatch.label;
    }

    // Match remaining main navigation routes
    const mainMatch = navigation.find((item) =>
      isRouteActive(currentPath, item.href)
    );

    return mainMatch?.label ?? "";
  };

  const currentActive = getActiveLabel();

  // Handle navigation clicks
  const handleNavigationClick = (href: string) => {
    const hash = href.split("#")[1];

    setActiveHash(hash ? `#${hash}` : "");
  };

  return (
    <nav className="desktop-navigation">
      {navigation.map((item) => {
        const isActive = currentActive === item.label;

        return (
          <div
            key={item.label}
            className="nav-item"
          >
            <Link
              href={item.href}
              className={`nav-link ${isActive ? "active" : ""
                }`}
              onClick={() =>
                handleNavigationClick(item.href)
              }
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
                    className={
                      isRouteActive(
                        currentPath,
                        child.href
                      )
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      handleNavigationClick(child.href)
                    }
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}