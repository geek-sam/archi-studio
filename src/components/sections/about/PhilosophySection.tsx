import { motion, type Variants } from "framer-motion";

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
    y: 35,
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

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stats = [
  {
    number: "17",
    suffix: "+",
    label: "Years of experience",
  },
  {
    number: "67",
    suffix: "+",
    label: "Expert members",
  },
  {
    number: "1M",
    suffix: "+",
    label: "Expert members",
  },
];

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="overflow-hidden bg-[var(--color-background)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-[7.5%]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1.1fr_1fr] lg:gap-8 xl:gap-10">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-start"
          >
            {/* Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center gap-2 font-[var(--font-display)] text-sm font-bold uppercase"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
              Our Philosophy
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="max-w-[480px] font-[var(--font-display)] text-[clamp(40px,4vw,62px)] font-semibold uppercase leading-[0.98] tracking-[-0.065em] text-[var(--color-text-primary)]"
            >
              Design With Purpose, Build With Integrity
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-8 max-w-[470px] text-base leading-[1.8] tracking-[-0.025em] text-[var(--color-text-secondary)] md:text-lg"
            >
              At Optik, we believe architecture should improve lives, respect
              the environment, and tell a story. Every line we draw reflects
              purpose, creativity, and care. Our mission is to deliver spaces
              that endure aesthetically, functionally, and emotionally.
            </motion.p>

            {/* STATISTICS */}
            <motion.div
              variants={containerVariants}
              className="mt-16 grid w-full grid-cols-3 gap-4 md:mt-20"
            >
              {stats.map((stat) => (
                <motion.div
                  variants={itemVariants}
                  key={stat.number}
                  className="flex flex-col items-start"
                >
                  <div className="flex items-baseline">
                    <span className="font-[var(--font-display)] text-[clamp(34px,3.2vw,54px)] font-semibold leading-none tracking-[-0.07em] text-[var(--color-primary)]">
                      {stat.number}
                    </span>

                    <span className="ml-0.5 text-2xl font-medium md:text-3xl">
                      {stat.suffix}
                    </span>
                  </div>

                  <p className="mt-2 max-w-[110px] text-sm font-semibold leading-[1.7] tracking-tight text-[var(--color-text-primary)] md:text-base">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* CENTER ARCHITECTURE IMAGE */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative w-full overflow-hidden rounded-lg"
          >
            <div className="aspect-[0.78/1] w-full">
              <img
                src="/images/philosophy-main.avif"
                alt="Contemporary sculptural architectural exterior"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-[1.035]"
              />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-start lg:pl-1"
          >
            {/* SMALL CONCEPTUAL IMAGE */}
            <motion.div
              variants={imageVariants}
              className="w-full max-w-[210px] overflow-hidden rounded-lg"
            >
              <div className="aspect-square">
                <img
                  src="/images/philosophy-concept.avif"
                  alt="Architectural material and concept composition"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* MISSION STATEMENT */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[440px] text-base leading-[1.85] tracking-[-0.025em] text-[var(--color-text-secondary)] md:text-lg"
            >
              Our mission is to create purposeful, innovative, and enduring
              spaces through a process that values collaboration, creativity,
              and sustainability. Every line we draw and every space we craft
              reflects our commitment to human-centered design, technical
              precision, and timeless aesthetic values.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
