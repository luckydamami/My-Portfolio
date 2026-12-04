import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
  CodeXml,
  FolderCode,
  BriefcaseBusiness,
  Award,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
];

const portfolioLinks = [
  {
    name: "Projects",
    href: "#projects",
    description: "Explore my development work",
    icon: FolderCode,
  },
  {
    name: "Experience",
    href: "#experience",
    description: "My professional journey",
    icon: BriefcaseBusiness,
  },
  {
    name: "Certifications",
    href: "#certifications",
    description: "Credentials and achievements",
    icon: Award,
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");

  const isPortfolioActive =
    portfolioLinks.some((link) => link.href === activeMenu) ||
    activeMenu === "portfolio";

  const menuIndicator = (active) =>
    `relative after:absolute after:bottom-0 after:left-1/2 after:h-[5px] after:w-[5px] after:-translate-x-1/2 after:rounded-full after:bg-accent after:content-[''] after:transition-all after:duration-200 hover:text-accent hover:after:scale-100 hover:after:opacity-100 ${
      active
        ? "text-accent after:scale-100 after:opacity-100"
        : "text-muted after:scale-0 after:opacity-0"
    }`;

  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  };

  const selectMenu = (href) => {
    setActiveMenu(href);
    closeMenu();
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (dropdownRef.current?.contains(document.activeElement)) {
          dropdownButtonRef.current?.focus();
        }

        setIsDropdownOpen(false);
        setIsMenuOpen(false);
        setIsMobileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-paper/95 shadow-sm backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="flex h-[72px] items-center justify-between gap-6 px-5 lg:px-6"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => selectMenu("#home")}
            aria-label="Portfolio home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white transition-all duration-300 group-hover:-rotate-6 group-hover:bg-accent">
              <CodeXml size={22} strokeWidth={1.8} />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold leading-none tracking-tight text-ink">
                dev<span className="text-accent">.</span>
              </span>

              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                Portfolio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => selectMenu(link.href)}
                aria-current={activeMenu === link.href ? "location" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${menuIndicator(activeMenu === link.href)}`}
              >
                {link.name}
              </a>
            ))}

            {/* Portfolio Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsDropdownOpen(false);
                }
              }}
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                onClick={() => {
                  setActiveMenu("portfolio");
                  setIsDropdownOpen(true);
                }}
                aria-expanded={isDropdownOpen}
                aria-controls="portfolio-dropdown"
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${menuIndicator(isDropdownOpen || isPortfolioActive)} ${
                  isDropdownOpen ? "bg-accent/10" : "hover:bg-ink/5"
                }`}
              >
                Portfolio
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Content */}
              <div
                id="portfolio-dropdown"
                inert={!isDropdownOpen}
                className={`absolute left-1/2 top-full w-[310px] origin-top -translate-x-1/2 pt-3 transition-all duration-200 ${
                  isDropdownOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-2 scale-95 opacity-0"
                }`}
              >
                <div className="rounded-2xl border border-border bg-white p-2 shadow-xl">
                  <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted">
                    Explore Portfolio
                  </p>

                  {portfolioLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => selectMenu(link.href)}
                        aria-current={
                          activeMenu === link.href ? "location" : undefined
                        }
                        className="group flex items-center gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-ink/5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink/5 text-ink transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                          <Icon size={19} strokeWidth={1.8} />
                        </div>

                        <div className="flex-1">
                          <p
                            className={`text-sm font-semibold group-hover:text-accent ${activeMenu === link.href ? "text-accent" : "text-ink"}`}
                          >
                            {link.name}
                          </p>

                          <p className="mt-0.5 text-xs leading-relaxed text-muted">
                            {link.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Education */}
            <a
              href="#education"
              onClick={() => selectMenu("#education")}
              aria-current={
                activeMenu === "#education" ? "location" : undefined
              }
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-ink/5 ${menuIndicator(activeMenu === "#education")}`}
            >
              Education
            </a>
          </div>

          {/* Desktop Right Section */}
          <div className="hidden shrink-0 items-center gap-5 lg:flex">
            {/* Availability Status */}
            <div className="hidden items-center gap-2 xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="text-xs font-medium text-muted">
                Available for work
              </span>
            </div>

            {/* Contact CTA */}
            <a
              href="#contact"
              onClick={() => selectMenu("#contact")}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-accent hover:shadow-lg"
            >
              Let's Talk
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-ink transition-colors hover:bg-ink/5 lg:hidden"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`border-t border-border px-4 pb-5 pt-3 lg:hidden ${
            isMenuOpen ? "block" : "hidden"
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => selectMenu(link.href)}
                aria-current={activeMenu === link.href ? "location" : undefined}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-ink/5 ${menuIndicator(activeMenu === link.href)}`}
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Portfolio Dropdown */}
            <button
              type="button"
              onClick={() => setIsMobileDropdownOpen((prev) => !prev)}
              aria-expanded={isMobileDropdownOpen}
              aria-controls="mobile-portfolio-dropdown"
              className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${menuIndicator(isMobileDropdownOpen || isPortfolioActive)} ${
                isMobileDropdownOpen ? "bg-accent/10" : "hover:bg-ink/5"
              }`}
            >
              Portfolio
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  isMobileDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id="mobile-portfolio-dropdown"
              className={isMobileDropdownOpen ? "block" : "hidden"}
            >
              <div className="ml-4 flex flex-col gap-1 border-l border-border pl-3">
                {portfolioLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => selectMenu(link.href)}
                      aria-current={
                        activeMenu === link.href ? "location" : undefined
                      }
                      className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-ink/5 ${menuIndicator(activeMenu === link.href)}`}
                    >
                      <Icon size={17} />
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <a
              href="#education"
              onClick={() => selectMenu("#education")}
              aria-current={
                activeMenu === "#education" ? "location" : undefined
              }
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-ink/5 ${menuIndicator(activeMenu === "#education")}`}
            >
              Education
            </a>

            {/* Mobile Bottom Section */}
            <div className="mt-3 border-t border-border px-3 pt-4">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />

                <span className="text-xs font-medium text-muted">
                  Available for work
                </span>
              </div>

              <a
                href="#contact"
                onClick={() => selectMenu("#contact")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
