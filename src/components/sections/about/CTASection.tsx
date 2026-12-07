import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function CTASection() {
  return (
    <section
      id="contact-cta"
      className="relative isolate flex min-h-[600px] w-full items-end overflow-hidden bg-[var(--color-primary)] md:min-h-[680px] lg:min-h-[760px]"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-20"
      >
        <img
          src="/images/contact-architecture.jpg"
          alt="Contemporary luxury architectural residence"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* DARK GRADIENT OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/5 via-black/10 to-black/85" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-[65%] bg-gradient-to-t from-black/55 to-transparent" />

      {/* CONTENT */}
      <div className="mx-auto w-full max-w-[1600px] px-[7.5%] pb-16 pt-32 md:pb-20 lg:pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10"
        >
          {/* HEADING */}
          <div className="max-w-[1000px]">
            <motion.h2
              variants={itemVariants}
              className="font-display text-[clamp(42px,7vw,80px)] font-medium uppercase leading-[0.96] text-white"
            >
              Let’s Build Something
              <br className="hidden sm:block" />
              Extraordinary
            </motion.h2>
          </div>

          {/* CTA BUTTON */}
          <motion.a
            variants={itemVariants}
            href="#footer"
            className="group mb-1 inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-black px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-primary)] md:px-9 md:py-5 md:text-base"
          >
            Book a Consultation
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-[-45deg]">
              <ArrowRight size={19} strokeWidth={1.6} />
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
