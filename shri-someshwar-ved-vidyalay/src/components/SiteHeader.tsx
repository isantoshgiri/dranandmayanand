
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

type Lang = "hi" | "en";

type SiteHeaderProps = {
  lang: Lang;
  onLanguageChange: (lang: Lang) => void;
};

const navItems = [
  { id: "home", hi: "होम", en: "Home" },
  { id: "about", hi: "परिचय", en: "About Us" },
  { id: "adhyaksha", hi: "अध्यक्ष", en: "Chairperson" },
  { id: "education", hi: "शिक्षा", en: "Education" },
  { id: "gurukul", hi: "गुरुकुल जीवन", en: "Gurukul Life" },
  { id: "activities", hi: "गतिविधियां", en: "Activities" },
  { id: "gallery", hi: "गैलरी", en: "Gallery" },
  { id: "contact", hi: "संपर्क", en: "Contact" },
];

export default function SiteHeader({
  lang,
  onLanguageChange,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const getHref = (id: string) => {
  const routes: Record<string, string> = {
    home: "/",
    about: "/about-us",
    adhyaksha: "/adhyaksha",
    education: "/education",
    gurukul: "/gurukul",
    activities: "/activities",
    gallery: "/gallery",
    contact: "/contact",
  };

  return routes[id] || "/";
};

  const donateHref = isHome ? "#donation" : "/#donation";

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container container--wide navbar__inner">

        <a href="/" className="brand" aria-label="Shri Someshwar Ved Vidyalaya">
          <img
            src="/logo.png"
            alt="विद्यालय का लोगो"
            className="brand__logo"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span className="brand__text">
            <span className="brand__name">
              {lang === "hi"
                ? "श्री सोमेश्वर वेद विद्यालय"
                : "Shri Someshwar Ved Vidyalay"}
            </span>
            <span className="brand__place">
              {lang === "hi" ? "उज्जैन, मध्य प्रदेश" : "Ujjain, Madhya Pradesh"}
            </span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={getHref(item.id)}>
              {lang === "hi" ? item.hi : item.en}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label="Select language">
            <button
              type="button"
              aria-pressed={lang === "hi"}
              onClick={() => onLanguageChange("hi")}
            >
              हिन्दी
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => onLanguageChange("en")}
            >
              EN
            </button>
          </div>

          <a
            href={donateHref}
            className="btn btn--saffron btn--sm btn--donate"
          >
            <Heart size={16} />
            {lang === "hi" ? "दान करें" : "Donate"}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <nav className="mobile-menu__inner" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={getHref(item.id)}
                  className="mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {lang === "hi" ? item.hi : item.en}
                </a>
              ))}

              <div className="mobile-menu__row">
                <div className="lang-switch">
                  <button
                    type="button"
                    aria-pressed={lang === "hi"}
                    onClick={() => onLanguageChange("hi")}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    aria-pressed={lang === "en"}
                    onClick={() => onLanguageChange("en")}
                  >
                    EN
                  </button>
                </div>

                <a
                  href={donateHref}
                  className="btn btn--saffron btn--sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <Heart size={16} />
                  {lang === "hi" ? "दान करें" : "Donate"}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
