import { motion, type Variants } from "framer-motion";
import { Phone, Mail } from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative min-h-[850px] overflow-hidden bg-[var(--color-background)] pt-20 md:pt-24"
    >
      <div className="relative z-20 mx-auto max-w-[1500px] px-[10%]">
        {/* FOOTER INFORMATION */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4 md:gap-8"
        >
          {/* VISIT */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 font-[var(--font-display)] text-base font-bold uppercase">
              Visit
            </h3>

            <address className="not-italic text-base leading-[1.7] tracking-tight text-[var(--color-text-primary)]">
              375 Greenfield Avenue,
              <br />
              New York, YK 12134,
              <br />
              United Kingdom
            </address>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 font-[var(--font-display)] text-base font-bold uppercase">
              Quick Links
            </h3>

            <nav className="flex flex-col items-start gap-3 text-base">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Privacy Policy", href: "/privacy-policy" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-opacity duration-300 hover:opacity-50"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* CONNECT */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 font-[var(--font-display)] text-base font-bold uppercase">
              Connect
            </h3>

            <nav className="flex flex-col items-start gap-3 text-base">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-50"
              >
                Facebook
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-50"
              >
                Linkedin
              </a>
            </nav>
          </motion.div>

          {/* BRAND CONTACT */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start md:pl-4"
          >
            {/* Logo */}
            <a
              href="/"
              className="mb-7 flex items-center gap-1 text-xl font-extrabold tracking-tight"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                O.
              </span>
              OPTIK.
            </a>

            {/* Phone */}
            <a
              href="tel:+8712309876"
              className="mb-5 flex items-center gap-4 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
              aria-label="Call us"
            >
              <Phone size={19} fill="currentColor" />
            </a>

            {/* Email */}
            <a
              href="mailto:contact@optik.com"
              className="flex items-center gap-4 text-base transition-opacity hover:opacity-50"
            >
              <Mail
                size={20}
                className="text-[var(--color-text-secondary)]"
                fill="currentColor"
              />
              contact@optik.com
            </a>

            {/* Copyright */}
            <p className="mt-12 whitespace-nowrap text-sm tracking-tight">
              © 2026 Optik, All Rights Reserved
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ARCHITECTURE IMAGE */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[70%] w-full">
        <motion.img
          initial={{ opacity: 0, scale: 1.08, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          src="/images/footer-house.avif"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* White gradient fade */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)] via-[var(--color-background)]/60 to-transparent" /> */}

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-[var(--color-background)]/95 to-transparent" />
      </div>

      {/* OVERSIZED BRAND WORDMARK */}
      <div className="pointer-events-none absolute bottom-[-2%] left-0 z-10 w-full overflow-hidden">
        <motion.div
          initial={{
            opacity: 0,
            y: 120,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 1.2,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-center justify-center whitespace-nowrap font-[var(--font-display)] text-[clamp(130px,23vw,340px)] font-extrabold leading-[0.8] tracking-[-0.085em] text-[#252525]"
        >
          <span className="relative inline-flex items-center">
            <span className="relative flex h-[0.88em] w-[0.88em] items-center justify-center rounded-full border-[0.2em] border-current">
              <span className="absolute -bottom-[0.02em] right-[0.02em] h-[0.34em] w-[0.34em] rounded-full bg-current" />
            </span>
            <span>OPTIK.</span>
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
