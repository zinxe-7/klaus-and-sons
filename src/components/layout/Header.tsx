"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Wrench, Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Plumbing", href: "#", active: true },
    { name: "Heating", href: "#" },
    { name: "Air Conditioning", href: "#" },
    { name: "Maintenance", href: "#" },
    { name: "Reviews", href: "#" },
    { name: "About", href: "#" },
  ];

  return (
    <>
      <header
        id="main-header"
        className={cn(
          "bg-surface-container-lowest border-b border-outline-variant shadow-sm sticky top-[36px] z-40 transition-all duration-300 h-20",
          scrolled && "header-scrolled"
        )}
      >
        <nav className="flex justify-between items-center w-full px-4 lg:px-section-gap max-w-container-max mx-auto h-full">
          <Link
            href="/"
            className="text-headline-md font-headline-md font-bold text-primary flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
          >
            <Wrench className="text-service-blue h-8 w-8" />
            Klaus & Sons
          </Link>

          <div className="hidden md:flex items-center gap-8 font-label-md">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "transition-colors hover:translate-y-[-1px] inline-block",
                  link.active
                    ? "text-primary border-b-2 border-primary font-bold pb-1"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:9099825698"
              className="hidden lg:flex font-bold text-primary hover:text-service-blue transition-colors items-center gap-2"
            >
              909-982-5698
            </a>
            <button className="hidden md:block bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md uppercase transition-all hover:scale-105 active:scale-95 hover:shadow-lg">
              Request Service
            </button>
            <button
              className="md:hidden p-2 text-primary hover:bg-surface-variant rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-28 px-6 pb-6 overflow-y-auto md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-xl font-bold py-2 border-b border-outline-variant/30",
                  link.active ? "text-service-blue" : "text-primary"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-4">
              <a
                href="tel:9099825698"
                className="flex font-bold text-lg text-primary items-center gap-3 py-3 border border-outline-variant rounded-lg justify-center"
              >
                <Phone className="h-5 w-5" />
                909-982-5698
              </a>
              <button className="bg-primary text-on-primary px-6 py-4 rounded-lg font-bold uppercase transition-all active:scale-95 w-full">
                Request Service
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
