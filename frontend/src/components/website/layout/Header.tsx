"use client";

import { useState } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  ArrowRight,
  Search,
  Menu,
  X,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { getImagePath } from "@/utils/getImagePath";

import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";
import Navigation from "./Navigation";

import { navigation } from "@/data/navigation.data";
import { services } from "@/data/services.data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState("");

  const results = services.filter((service) =>
    `${service.title} ${service.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <header className="site-header">
      <Container className="header-inner">
        <Logo />

        <Navigation />

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Search products"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
          >
            <Search size={23} />
          </button>

          <a
            href={
              whatsappNumber
                ? `https://wa.me/${whatsappNumber}`
                : "/contact"
            }
            className="whatsapp-button"
            aria-label="Contact on WhatsApp"
          >
            <FaWhatsapp size={25} />
          </a>

          <Link
            href="/contact"
            className="btn btn-primary header-quote"
          >
            Get a Quote
            <ArrowRight size={17} />
          </Link>

          <button
            className="mobile-menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}
          </button>
        </div>
      </Container>

      {searchOpen && (
        <div className="search-panel">
          <Container>
            <div className="search-input-wrapper">
              <Search size={20} />

              <input
                autoFocus
                type="search"
                placeholder="Search batteries, solar panels..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <button
                className="icon-button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="search-results">
              {results.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  onClick={() => setSearchOpen(false)}
                >
                  {service.title}
                  <ArrowRight size={16} />
                </Link>
              ))}

              {results.length === 0 && (
                <p>No products found.</p>
              )}
            </div>
          </Container>
        </div>
      )}

      {menuOpen && (
        <div className="mobile-navigation">
          {navigation.map((item) => (
            <div
              className="mobile-nav-item"
              key={item.label}
            >
              <div className="mobile-nav-row">
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>

                {item.children && (
                  <button
                    className="icon-button"
                    aria-label={`Expand ${item.label}`}
                    aria-expanded={expanded === item.label}
                    onClick={() =>
                      setExpanded(
                        expanded === item.label
                          ? ""
                          : item.label
                      )
                    }
                  >
                    <ChevronDown size={18} />
                  </button>
                )}
              </div>

              {item.children &&
                expanded === item.label && (
                  <div className="mobile-submenu">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
            </div>
          ))}

          <Link
            href="/contact"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </header>
  );
}