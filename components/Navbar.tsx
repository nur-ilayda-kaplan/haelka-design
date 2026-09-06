"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { REVEAL_SECTION_EVENT } from "@/lib/scrollReveal";
import { typography } from "@/styles/typography";
import type { Language, NavKey } from "@/locales/types";

const NAV_ITEMS = [
  { href: "/#hakkimda", key: "hakkimda" },
  { href: "/#marka-hikayesi", key: "markaHikayesi" },
  { href: "/#urunler", key: "urunler" },
  { href: "/#basinda", key: "basinda" },
  { href: "/#bulten", key: "bulten" },
  { href: "/#iletisim", key: "iletisim" },
] as const satisfies ReadonlyArray<{ href: string; key: NavKey }>;

const LANGUAGE_ITEMS = [
  { value: "tr", labelKey: "tr" },
  { value: "en", labelKey: "en" },
] as const satisfies ReadonlyArray<{
  value: Language;
  labelKey: "tr" | "en";
}>;

type Messages = ReturnType<typeof useLanguage>["messages"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const stickyNavRef = useRef<HTMLElement | null>(null);
  const { language, setLanguage, messages } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return;
    }

    const updateHeaderHeightVar = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${header.offsetHeight}px`,
      );
    };

    updateHeaderHeightVar();

    const resizeObserver = new ResizeObserver(updateHeaderHeightVar);
    resizeObserver.observe(header);
    window.addEventListener("resize", updateHeaderHeightVar);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeaderHeightVar);
    };
  }, []);

  // The sticky nav row is hidden (0 height) below lg, so this naturally
  // measures 0 on mobile — matching the fact that nothing is sticky there.
  useEffect(() => {
    const stickyNav = stickyNavRef.current;
    if (!stickyNav) {
      return;
    }

    const updateStickyNavOffsetVar = () => {
      document.documentElement.style.setProperty(
        "--sticky-nav-offset",
        `${stickyNav.offsetHeight}px`,
      );
    };

    updateStickyNavOffsetVar();

    const resizeObserver = new ResizeObserver(updateStickyNavOffsetVar);
    resizeObserver.observe(stickyNav);
    window.addEventListener("resize", updateStickyNavOffsetVar);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateStickyNavOffsetVar);
    };
  }, []);

  const handleNavLinkClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobileMenu = false,
  ) => {
    if (closeMobileMenu) {
      setMobileMenuOpen(false);
    }

    const hashIndex = href.indexOf("#");
    if (hashIndex === -1 || window.location.pathname !== "/") {
      return;
    }

    const targetId = href.slice(hashIndex + 1);
    if (!targetId) {
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();

    const nextHash = `#${targetId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", `/${nextHash}`);
    }

    // pushState doesn't fire a `hashchange` event, so HomePageContent's
    // hash-driven reveal effect never runs for this click — dispatch the
    // same event it dispatches itself, otherwise a section that hasn't
    // been scrolled past yet (whileInView never fired) opens blank, as
    // confirmed for Ürünler when tapped from the mobile menu.
    window.dispatchEvent(
      new CustomEvent(REVEAL_SECTION_EVENT, { detail: { id: targetId } }),
    );
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const closeMenu = () => setMobileMenuOpen(false);

    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`relative z-40 border-b border-[rgba(92,76,66,0.08)] bg-(--haelka-white-beige) backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-[rgba(92,76,66,0.12)] shadow-[0_16px_36px_rgba(92,76,66,0.12)]"
            : "shadow-[0_8px_26px_rgba(92,76,66,0.06)]"
        }`}
        role="banner"
      >
        <div className="hidden lg:block">
          <div className="mx-auto w-full max-w-384 px-8 pb-1.5 pt-2 xl:px-10">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center">
              {/* Empty spacer keeps the grid's 1fr/auto/1fr symmetry so the
                  logo stays centered against the Instagram/language block
                  on the right, now that the search button is gone. */}
              <div aria-hidden="true" />

              <Link
                href="/"
                className="justify-self-center transition-opacity duration-300 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
              >
                <Image
                  src={site.assets.logo.primary}
                  alt={messages.header.logoAlt}
                  width={270}
                  height={92}
                  priority
                  sizes="180px"
                  className="h-auto w-44"
                />
              </Link>

              <div className="flex items-center justify-end gap-5 text-[1.05rem] font-bold tracking-[0.02em] text-(--haelka-ink-soft) xl:text-[1.15rem]">
                <InstagramMenu
                  messages={messages}
                  popoverId="instagram-popover-desktop"
                  buttonClassName="inline-flex h-12 w-12 items-center justify-center rounded-full text-(--haelka-ink-soft) transition-colors duration-300 hover:text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
                  iconClassName="h-7 w-7"
                  popoverClassName="absolute right-0 top-10 z-60 w-70 origin-top-right rounded-2xl border border-[rgba(92,76,66,0.12)] bg-[rgba(255,252,248,0.98)] p-2 shadow-[0_18px_45px_rgba(92,76,66,0.16)] backdrop-blur-sm transition-all duration-300 ease-out"
                />

                <div
                  aria-label={messages.header.languageLabel}
                  className="inline-flex items-center"
                >
                  {LANGUAGE_ITEMS.map((item, index) => (
                    <div key={item.value} className="inline-flex items-center">
                      <button
                        type="button"
                        onClick={() => setLanguage(item.value)}
                        aria-pressed={language === item.value}
                        className={`inline-flex items-center justify-center rounded-full px-3 py-1 leading-none transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) xl:px-3.5 xl:py-1.5 ${
                          language === item.value
                            ? "bg-[rgba(201,178,162,0.28)] text-(--haelka-ink)"
                            : "text-(--haelka-ink-soft) hover:text-(--haelka-ink)"
                        }`}
                      >
                        {messages.languageSwitcher[item.labelKey]}
                      </button>
                      {index < LANGUAGE_ITEMS.length - 1 ? (
                        <span className="px-1.5 text-[rgba(92,76,66,0.42)]">
                          |
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-auto mt-1 flex w-full max-w-[calc(100vw-12rem)] items-center justify-center gap-5">
              <span className="h-[1.2px] flex-1 bg-(--color-accent)" />
              <p
                className="whitespace-nowrap text-[1.55rem] leading-none text-(--color-accent) xl:text-[1.75rem]"
                style={{ fontFamily: "var(--font-dancing-script)" }}
              >
                {messages.hero.slogan}
              </p>
              <span className="h-[1.2px] flex-1 bg-(--color-accent)" />
            </div>
          </div>

          <nav
            ref={stickyNavRef}
            aria-label={messages.header.navigationLabel}
            className="sticky top-0 z-50 border-t border-[rgba(92,76,66,0.1)] bg-(--haelka-white-beige) backdrop-blur-xl"
          >
            <div
              className={`mx-auto flex w-full max-w-384 items-center justify-center gap-11 px-8 py-1.5 text-(--haelka-ink) xl:gap-35 ${typography.navLink}`}
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavLinkClick(event, item.href)}
                  className="relative whitespace-nowrap transition-colors duration-300 hover:text-[rgba(92,76,66,0.74)] after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-500 after:ease-out hover:after:w-full"
                >
                  {messages.header.nav[item.key]}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="lg:hidden">
          <div className="mx-auto grid min-h-14 w-full max-w-384 grid-cols-[1fr_auto_1fr] items-center px-4 py-2 sm:px-6">
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? messages.header.closeMenu
                  : messages.header.openMenu
              }
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-self-start rounded-full border border-[rgba(92,76,66,0.12)] bg-[rgba(255,252,248,0.7)] text-(--haelka-ink) transition-all duration-300 hover:bg-(--haelka-white-beige) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2"
            >
              <span className="sr-only">{messages.header.menuSrOnly}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="mx-auto h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                {mobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            <Link
              href="/"
              className="justify-self-center transition-opacity duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2"
            >
              <Image
                src={site.assets.logo.primary}
                alt={messages.header.logoAlt}
                width={180}
                height={60}
                loading="lazy"
                sizes="(min-width: 640px) 176px, 160px"
                className="h-auto w-40 sm:w-44"
              />
            </Link>

            <div className="justify-self-end">
              <InstagramMenu
                messages={messages}
                popoverId="instagram-popover-mobile"
                buttonClassName="inline-flex h-11 w-11 items-center justify-center rounded-full text-(--haelka-ink-soft) transition-colors duration-300 hover:text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
                iconClassName="h-6 w-6"
                popoverClassName="absolute right-0 top-12 z-60 w-64 origin-top-right rounded-2xl border border-[rgba(92,76,66,0.12)] bg-[rgba(255,252,248,0.98)] p-2 shadow-[0_18px_45px_rgba(92,76,66,0.16)] backdrop-blur-sm transition-all duration-300 ease-out"
              />
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-384 items-center gap-3 px-6 pb-2 sm:gap-4 sm:px-8">
            <span className="h-[1.2px] flex-1 bg-(--color-accent)" />
            <p
              className="whitespace-nowrap text-[1.4rem] leading-none text-(--color-accent) sm:text-[1.45rem]"
              style={{ fontFamily: "var(--font-dancing-script)" }}
            >
              {messages.hero.slogan}
            </p>
            <span className="h-[1.2px] flex-1 bg-(--color-accent)" />
          </div>
        </div>
      </header>

      <MobileNavDrawer
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        language={language}
        setLanguage={setLanguage}
        messages={messages}
        handleNavLinkClick={handleNavLinkClick}
      />
    </>
  );
}

function MobileNavDrawer({
  mobileMenuOpen,
  setMobileMenuOpen,
  language,
  setLanguage,
  messages,
  handleNavLinkClick,
}: {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  messages: Messages;
  handleNavLinkClick: (
    event: ReactMouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobileMenu?: boolean,
  ) => void;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-[rgba(46,36,32,0.35)] transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id="mobile-nav"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(20rem,85vw)] flex-col overflow-y-auto bg-[rgba(250,248,245,0.98)] shadow-[0_20px_50px_rgba(92,76,66,0.22)] transition-transform duration-300 ease-out will-change-transform lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-(--haelka-ink-soft)">
            {messages.header.menuSrOnly}
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={messages.header.closeMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-(--haelka-ink-soft) transition-colors duration-300 hover:text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div
          aria-label={messages.header.languageLabel}
          className="mx-auto mb-2 flex w-full items-center justify-end px-4 pt-3 text-xs font-semibold tracking-[0.08em] text-(--haelka-ink-soft) sm:px-6"
        >
          {LANGUAGE_ITEMS.map((item, index) => (
            <div
              key={`mobile-${item.value}`}
              className="inline-flex items-center"
            >
              <button
                type="button"
                onClick={() => setLanguage(item.value)}
                aria-pressed={language === item.value}
                className={`inline-flex h-7 w-16 items-center justify-center whitespace-nowrap rounded-full box-border px-0 font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) ${
                  language === item.value
                    ? "bg-[rgba(201,178,162,0.28)] text-(--haelka-ink)"
                    : "text-(--haelka-ink-soft) hover:text-(--haelka-ink)"
                }`}
              >
                {messages.languageSwitcher[item.labelKey]}
              </button>
              {index < LANGUAGE_ITEMS.length - 1 ? (
                <span className="inline-flex w-4 justify-center">|</span>
              ) : null}
            </div>
          ))}
        </div>

        <nav className="flex w-full flex-col px-4 py-3 sm:px-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavLinkClick(event, item.href, true)}
              className={`rounded-lg border-b border-[rgba(92,76,66,0.08)] px-2 py-3 text-(--haelka-ink) transition-all duration-300 last:border-b-0 hover:bg-[rgba(201,178,162,0.16)] hover:text-(--haelka-ink-soft) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2 ${typography.navLink}`}
            >
              {messages.header.nav[item.key]}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}

function InstagramMenu({
  messages,
  popoverId,
  buttonClassName,
  iconClassName,
  popoverClassName,
}: {
  messages: Messages;
  popoverId: string;
  buttonClassName: string;
  iconClassName: string;
  popoverClassName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      if (!menuRef.current || !target) {
        return;
      }

      if (!menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-label={messages.header.instagram.buttonAriaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={() => setIsOpen((open) => !open)}
        className={buttonClassName}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={iconClassName}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.4"
            cy="6.6"
            r="0.9"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </button>

      <div
        id={popoverId}
        role="menu"
        aria-label={messages.header.instagram.menuAriaLabel}
        className={`${popoverClassName} ${
          isOpen
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.08em] text-(--haelka-ink-soft)">
          {messages.header.instagram.menuTitle}
        </p>

        {messages.header.instagram.accounts.map((account) => (
          <a
            key={account.url}
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setIsOpen(false)}
            className="block rounded-xl px-3 py-2.5 transition-all duration-300 hover:bg-[rgba(201,178,162,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
          >
            <p className="text-sm font-semibold tracking-[0.01em] text-(--haelka-ink)">
              {account.title}
            </p>
            <p className="text-xs text-(--haelka-ink-soft)">
              {account.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
