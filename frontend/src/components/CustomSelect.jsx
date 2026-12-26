import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";

/**
 * Reusable SOMA-styled custom dropdown rendered via Portal so it NEVER
 * clips or hides behind cards, tables, or overflow containers.
 */
export default function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = "Select an option...",
  emptyMessage = "No options available",
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0, openUp: false });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 180 && rect.top > spaceBelow;
    setCoords({
      top: openUp ? rect.top - 8 : rect.bottom + 8,
      left: rect.left,
      width: rect.width,
      openUp,
    });
  }, []);

  useLayoutEffect(() => {
    if (isOpen) {
      updatePosition();
    }
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleScrollOrResize = () => updatePosition();

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen, updatePosition]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setIsOpen(false);
  };

  return (
    <div className={`relative w-full ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full px-4 py-3.5 rounded-2xl text-xs font-medium flex items-center justify-between gap-2 text-left transition-all duration-250 cursor-pointer border backdrop-blur-md ${
          isOpen
            ? "border-[#7c5265]/50 dark:border-[#dfb4a2]/50 bg-[#fffcfa]/95 dark:bg-white/[0.08] shadow-[0_0_0_3px_rgba(124,82,101,0.12)] dark:shadow-[0_0_0_3px_rgba(223,180,162,0.12)]"
            : "border-[#2b2026]/14 dark:border-white/12 bg-[#fffcfa]/80 dark:bg-white/[0.04] hover:border-[#7c5265]/30 dark:hover:border-white/20"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption
              ? "text-[#2b2026] dark:text-[#f3eeec]"
              : "text-[#8a7b75] dark:text-[#8a8180]"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#7c5265] dark:text-[#dfb4a2] shrink-0 flex items-center"
        >
          <IconChevronDown size={15} stroke={2} />
        </motion.span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                ref={menuRef}
                initial={{ opacity: 0, y: coords.openUp ? 4 : -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: coords.openUp ? 4 : -4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{
                  position: "fixed",
                  left: coords.left,
                  width: coords.width,
                  ...(coords.openUp
                    ? { bottom: window.innerHeight - coords.top }
                    : { top: coords.top }),
                  zIndex: 9999,
                }}
                className="rounded-2xl border border-[#2b2026]/12 dark:border-white/12 bg-[#faf5f1]/96 dark:bg-[#1f1c22]/96 backdrop-blur-2xl shadow-[0_22px_48px_-14px_rgba(43,32,38,0.32)] dark:shadow-[0_24px_54px_-12px_rgba(0,0,0,0.72)] overflow-hidden p-1.5 max-h-60 overflow-y-auto sidebar-scrollbar"
              >
                {options.length === 0 ? (
                  <div className="px-3.5 py-3 text-center text-[11px] font-medium text-[#7e6f68] dark:text-[#8f8687]">
                    {emptyMessage}
                  </div>
                ) : (
                  options.map((opt) => {
                    const isSelected = String(opt.value) === String(value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelect(opt.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#2b2026] text-[#f8f3ef] dark:bg-[#dfb4a2]/20 dark:text-[#f5ebe6] keep-light-text"
                            : "text-[#3b2f2b] dark:text-[#d6cdca] hover:bg-[#f1dbdd]/55 dark:hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block truncate">{opt.label}</span>
                          {opt.sublabel && (
                            <span
                              className={`block text-[10px] truncate mt-0.5 ${
                                isSelected
                                  ? "text-[#e6b39d]"
                                  : "text-[#7e6f68] dark:text-[#8f8687]"
                              }`}
                            >
                              {opt.sublabel}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <IconCheck
                            size={14}
                            stroke={2.2}
                            className="shrink-0 text-[#e6b39d]"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
