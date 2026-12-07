import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Phone, ChevronRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative z-50 w-full bg-[var(--color-background)]"
    >
      <div className="mx-auto flex h-[90px] max-w-[1600px] items-center justify-between px-[7.5%] md:h-[94px]">
        {/* LOGO */}
        <motion.a
          variants={itemVariants}
          href="#home"
          aria-label="OPTIK home"
          className="flex shrink-0 items-center gap-1.5 text-[22px] font-extrabold tracking-[-0.06em]"
        >
          <span className="relative flex h-[29px] w-[29px] items-center justify-center rounded-full border-[7px] border-[var(--color-primary)]">
            <span className="absolute -bottom-[5px] -right-[5px] h-[11px] w-[11px] rounded-full bg-[var(--color-primary)]" />
          </span>

          <span>OPTIK.</span>
        </motion.a>

        {/* DESKTOP NAVIGATION */}
        <motion.nav
          variants={containerVariants}
          className="hidden items-center gap-8 lg:flex xl:gap-9"
        >
          {navLinks.map((link) => (
            <motion.a
              variants={itemVariants}
              key={link.label}
              href={link.href}
              className="group relative py-2 text-[17px] tracking-tight text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-primary)]"
            >
              {link.label}

              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--color-primary)] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.nav>

        {/* PHONE CONTACT */}
        <motion.div
          variants={itemVariants}
          className="hidden items-center gap-5 lg:flex"
        >
          <div className="flex items-center -space-x-2">
            <a
              href="tel:+8712309876"
              aria-label="Call OPTIK"
              className="relative z-10 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#dedede] text-[var(--color-primary)] transition-transform duration-300 hover:scale-105"
            >
              <Phone size={19} fill="currentColor" />
            </a>

            <a
              href="tel:+8712309876"
              aria-label="Call us"
              className="relative z-20 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-[var(--color-primary)] transition-transform duration-300 hover:translate-x-1"
            >
              <ChevronRight size={23} />
            </a>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[18px] text-[var(--color-text-secondary)]">
              Phone Us
            </span>

            <a
              href="tel:+8712309876"
              className="text-[17px] font-semibold tracking-tight text-[var(--color-primary)]"
            >
              ++87(123)09876
            </a>
          </div>
        </motion.div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-0 top-full w-full overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)] shadow-lg lg:hidden"
          >
            <motion.nav
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col px-[7.5%] py-5"
            >
              {navLinks.map((link) => (
                <motion.a
                  variants={itemVariants}
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[var(--color-border)] py-4 text-lg font-medium"
                >
                  {link.label}
                </motion.a>
              ))}

              {/* MOBILE PHONE CONTACT */}
              <motion.a
                variants={itemVariants}
                href="tel:+8712309876"
                className="mt-5 flex items-center gap-3"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dedede]">
                  <Phone size={18} fill="currentColor" />
                </span>

                <span className="flex flex-col">
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Phone Us
                  </span>
                  <span className="font-semibold">++87(123)09876</span>
                </span>
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
