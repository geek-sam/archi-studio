import { motion, type Variants } from "framer-motion";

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
    y: 40,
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

const headingVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 70,
    clipPath: "inset(100% 0 0 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0 0 0)",
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ServicePageHero() {
  return (
    <section
      id="about-hero"
      className="relative overflow-hidden bg-[var(--color-background)]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-94px)] max-w-[1600px] items-center px-[7.5%] py-16 md:py-20 lg:py-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.2fr] lg:gap-16 xl:gap-24">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col items-start"
          >
            {/* MAIN HEADING */}
            <div className="overflow-hidden">
              <motion.h1
                variants={headingVariants}
                className="font-display text-[clamp(68px,8vw,138px)] font-semibold uppercase leading-[0.91] tracking-[-0.065em] text-[var(--color-text-primary)]"
              >
                What We
                <br />
                Offer
              </motion.h1>
            </div>

            {/* DESCRIPTION */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[440px] text-base leading-[1.8] tracking-[-0.025em] text-[var(--color-text-primary)] md:text-lg"
            >
              From concept to construction, we provide comprehensive
              architectural services tailored to each project’s unique needs.
            </motion.p>
          </motion.div>

          {/* RIGHT ARCHITECTURE IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 45,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full overflow-hidden rounded-lg"
          >
            <div className="aspect-[0.92/1] w-full">
              <img
                src="/images/contact-hero-architecture.avif"
                alt="Contemporary geometric architectural building"
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.025]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
