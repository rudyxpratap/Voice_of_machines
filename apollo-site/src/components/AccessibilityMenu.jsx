import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Type, Contrast, X } from "lucide-react";

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const map = {
      "a11y-big-text": "biggerText",
      "a11y-high-contrast": "highContrast",
      "a11y-invert": "invertColors",
    };
    return () => {
      document.documentElement.classList.remove(
        ...Object.keys(map).map((k) => k)
      );
    };
  }, []);

  const get = (key) => document.documentElement.classList.contains(key);

  const toggle = (key, enabled) => {
    if (enabled) {
      document.documentElement.classList.add(key);
    } else {
      document.documentElement.classList.remove(key);
    }
  };

  const controls = [
    {
      id: "biggerText",
      key: "a11y-big-text",
      label: "Bigger Text",
      description: "Increase base type size across the site.",
      icon: <Type size={18} />,
    },
    {
      id: "highContrast",
      key: "a11y-high-contrast",
      label: "High Contrast",
      description: "Boost contrast for text and UI boundaries.",
      icon: <Contrast size={18} />,
    },
    {
      id: "invertColors",
      key: "a11y-invert",
      label: "Invert Colors",
      description: "Invert page colors for low-light reading.",
      icon: <EyeOff size={18} />,
    },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open accessibility settings"
        aria-expanded={open}
        className="fixed right-6 top-24 z-50 rounded-full border border-white/10 bg-lunar/80 p-3 backdrop-blur-xl shadow-[0_15px_40px_-12px_rgba(0,0,0,0.7)] transition-transform hover:scale-105 active:scale-95 sm:right-8 sm:top-28"
      >
        <Eye size={18} className="text-white" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Accessibility settings"
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md rounded-3xl border border-white/10 bg-lunar/95 p-6 backdrop-blur-xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] sm:max-w-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white">
                    Accessibility
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400">
                    Enterprise access tools
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close accessibility settings"
                  className="rounded-full p-2 text-gray-400 transition-colors hover:text-white hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-4">
                {controls.map((control) => (
                  <label
                    key={control.id}
                    className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.06] hover:border-white/20"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gold">
                        {control.icon}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {control.label}
                        </p>
                        <p className="text-xs text-gray-400">{control.description}</p>
                      </div>
                    </div>
                    <div className="relative h-6 w-11 rounded-full bg-white/10 transition-colors">
                      <div
                        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                          get(control.key) ? "translate-x-[18px]" : ""
                        }`}
                      />
                      <input
                        type="checkbox"
                        checked={get(control.key)}
                        onChange={(e) => toggle(control.key, e.target.checked)}
                        className="peer sr-only"
                      />
                    </div>
                  </label>
                ))}
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.25em] text-gray-500">
                Settings apply to your current session
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
