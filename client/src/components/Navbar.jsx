import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";

import { navLinks, profile } from "../data/portfolio";
import { useScrollTo } from "../hooks/useScrollTo";

// Tracks which section is currently in the middle of the viewport.
const useActiveSection = (ids) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    // Sections are lazy-loaded, so retry until they exist.
    let attempts = 0;
    let timer;
    const observe = () => {
      const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
      elements.forEach((element) => observer.observe(element));
      if (elements.length < ids.length && attempts < 20) {
        attempts += 1;
        timer = window.setTimeout(observe, 500);
      }
    };
    observe();

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [ids]);

  return active;
};

const SECTION_IDS = ["home", ...navLinks.map((link) => link.id)];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const active = useActiveSection(SECTION_IDS);
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const menuButtonRef = useRef(null);

  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(value > 24);
    // Hide on scroll down, reveal on scroll up.
    setHidden(value > 400 && value > previous && !open);
  });

  // Lock scrolling while the mobile menu is open, and close it with Escape.
  useEffect(() => {
    if (!open) return undefined;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lenis, open]);

  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    // Wait a frame so scrolling is unlocked before we start the scroll.
    window.requestAnimationFrame(() => scrollTo(id));
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-6"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 md:px-6 ${
            scrolled ? "glass-strong shadow-panel" : "border border-transparent"
          }`}
        >
          <a href="#home" onClick={(event) => go(event, "top")} className="group flex items-center gap-3" aria-label="Kunal Pawar, back to top">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric via-violet to-cyan font-display text-sm font-bold text-white shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg]">
              KP
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:block">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => go(event, link.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.resume} download="Kunal_Pawar_Resume.pdf" className="btn btn-primary hidden !px-4 !py-2 text-sm md:inline-flex">
              <FiDownload aria-hidden="true" /> Resume
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="btn btn-ghost !h-10 !w-10 !p-0 lg:hidden"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[95] flex flex-col bg-ink-950/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => go(event, link.id)}
                    className={`flex items-baseline gap-4 py-2 font-display text-3xl font-semibold ${
                      active === link.id ? "text-gradient" : "text-white"
                    }`}
                  >
                    <span className="font-mono text-xs text-slate-500">{String(index + 1).padStart(2, "0")}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto flex flex-wrap items-center gap-3"
            >
              <a href={profile.resume} download="Kunal_Pawar_Resume.pdf" className="btn btn-primary">
                <FiDownload aria-hidden="true" /> Resume
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost !h-12 !w-12 !p-0" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost !h-12 !w-12 !p-0" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
