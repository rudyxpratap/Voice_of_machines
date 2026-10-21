import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Globe, Map, Home, Info, Radio, Activity } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#/", icon: Home },
  { label: "Atlas", href: "#/atlas", icon: Map },
  { label: "Telemetry", href: "#/apollo#telemetry", icon: Activity },
  { label: "About", href: "#/about", icon: Info },
];

/**
 * Persistent slim top bar for the entire site.
 * Contains nav links and a Moon/Mars body toggle.
 *
 * @param {{ body: "Moon"|"Mars", onBodyChange: (b: "Moon"|"Mars") => void }} props
 */
export default function TopBar({ body = "Moon", onBodyChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || "#/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onHash = () => setCurrentHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const isMars = body === "Mars";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-100 ${
        scrolled
          ? "border-b border-slate-800 bg-slate-950/90 backdrop-blur-md"
          : "bg-slate-950/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-11 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo / Site Name */}
        <a
          href="#/"
          className="flex items-center gap-2.5 transition-colors hover:text-amber-400"
        >
          <Radio size={16} className="text-amber-500 shrink-0" />
          <div className="flex items-baseline gap-2">
            <span className="font-['American_Captain'] text-base uppercase tracking-[0.18em] text-slate-100">
              Voices of Machines <span className="text-amber-500 text-xs">::</span> Atlas
            </span>
            <span className="hidden lg:inline border-l border-slate-800 pl-2 font-mono text-[9px] uppercase tracking-wider text-slate-500">
              Abandoned but not forgotten
            </span>
          </div>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.label === "Telemetry"
                ? currentHash.includes("apollo") || currentHash.includes("telemetry")
                : link.href === "#/"
                ? currentHash === "#/" || currentHash === "#"
                : currentHash.startsWith(link.href);
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`flex items-center gap-1.5 rounded-none border border-transparent px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-75 ${
                    isActive
                      ? "border-slate-700 bg-slate-900 text-amber-400"
                      : "text-slate-400 hover:border-slate-800 hover:bg-slate-900/50 hover:text-slate-200"
                  }`}
                >
                  <link.icon size={12} />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side: Body toggle + mobile hamburger */}
        <div className="flex items-center gap-3">
          {/* Moon/Mars toggle */}
          <button
            type="button"
            onClick={() => onBodyChange?.(isMars ? "Moon" : "Mars")}
            className="flex items-center gap-1.5 rounded-none border border-slate-800 bg-slate-900/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-all duration-75 hover:border-slate-700 hover:bg-slate-900"
            aria-label={`Switch to ${isMars ? "Moon" : "Mars"}`}
          >
            {isMars ? (
              <>
                <Globe size={11} className="text-orange-400" />
                <span className="text-orange-400">Mars</span>
              </>
            ) : (
              <>
                <Moon size={11} className="text-cyan-400" />
                <span className="text-cyan-400">Moon</span>
              </>
            )}
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">{isMars ? "Moon" : "Mars"}</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="flex h-8 w-8 items-center justify-center rounded-none border border-slate-800 text-slate-400 transition-colors hover:bg-slate-900 hover:text-white md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="overflow-hidden border-t border-slate-800 bg-slate-950/95 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="border-b border-slate-900">
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 transition-colors hover:bg-slate-900 hover:text-amber-400"
                >
                  <link.icon size={14} />
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
