import { motion } from "framer-motion";
import AccessibilityMenu from "./AccessibilityMenu";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = [
    {
      label: "Mission Control",
      href: "#top",
      items: [
        { label: "Transcripts", href: "#top" },
        { label: "Crew Biographies", href: "#top" },
        { label: "Flight Plan", href: "#top" },
      ],
    },
    {
      label: "Press Kit",
      href: "#top",
      items: [
        { label: "Press Releases", href: "#top" },
        { label: "Technical Briefs", href: "#top" },
        { label: "Media Contacts", href: "#top" },
      ],
    },
    {
      label: "Archives",
      href: "#archives",
      items: [
        { label: "Telemetry Logs", href: "#/apollo#telemetry" },
        { label: "Historical Footage", href: "#archives" },
        { label: "Photo Gallery", href: "#top" },
      ],
    },
    {
      label: "Company",
      href: "#footer",
      items: [
        { label: "About Apollo", href: "#top" },
        { label: "Careers", href: "#top" },
        { label: "Privacy", href: "#footer" },
      ],
    },
  ];

  return (
    <footer id="footer" className="relative border-t border-white/10 bg-space pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <a href="#top" className="mb-6 inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-sm font-bold text-gold">
                XI
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.35em]">
                Apollo <span className="text-gold">11</span>
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              One of mankind's greatest achievements — the first manned landing on the Moon —
              realized through the precision, courage, and engineering of thousands of people.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#top"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-gold/50 hover:text-gold"
                aria-label="Mission on X"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#top"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-gold/50 hover:text-gold"
                aria-label="Mission on YouTube"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-red-500">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#top"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-gold/50 hover:text-gold"
                aria-label="Mission on GitHub"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </motion.div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {footerLinks.map((group) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="flex flex-col"
              >
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  {group.label}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-sm text-gray-400 transition-colors hover:text-gold"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.25em] text-gray-500">
            <p>
              &copy; {year} Apollo 11 Mission Site. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#footer" className="hover:text-gray-300">
                Privacy Policy
              </a>
              <a href="#footer" className="hover:text-gray-300">
                Terms of Use
              </a>
              <a href="#top" className="hover:text-gray-300">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>

      <AccessibilityMenu />
    </footer>
  );
}
