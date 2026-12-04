
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { navItems } from "@/data";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Détection de la section actuellement visible
  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Animation des éléments au défilement
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".section-heading, .service-card, .about-copy, .about-visual, .advantages-grid article, .tech-item, .project-card, .process-item, .contact-copy, .contact-form"
    );

    elements.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-inner">
        <Logo />

        <nav className="nav-links" aria-label="Navigation principale">
          {navItems.map(([label, id]) => (
            <a
              href={`#${id}`}
              key={id}
              className={activeSection === id ? "active" : ""}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="button button-small nav-cta" href="#contact">
          Parlons de votre projet <ArrowRight size={16} />
        </a>

        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}>
        {navItems.map(([label, id]) => (
          <a
            href={`#${id}`}
            key={id}
            className={activeSection === id ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {label} <ChevronRight size={16} />
          </a>
        ))}

        <a
          className="button"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Parlons de votre projet
        </a>
      </div>
    </header>
  );
};

export default Navbar;
