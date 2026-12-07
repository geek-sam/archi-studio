import { motion, type Variants } from "framer-motion";

const awards = [
  {
    title: "Coveted AIA National Design Award",
    year: "2024",
    category: "Architecture",
  },
  {
    title: "LEED Platinum Certification",
    year: "2024",
    category: "EcoVerde",
  },
  {
    title: "World Architecture Festival – Best Concept Design",
    year: "2024",
    category: "Architecture",
  },
  {
    title: "Dezeen Awards – Best Civic Project",
    year: "2024",
    category: "Interior",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 35,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AwardsSection() {
  return (
    <section
      id="awards"
      className="overflow-hidden bg-[var(--color-surface)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-[7.5%]">
        {/* SECTION HEADING */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 flex items-center justify-center gap-4 md:mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="flex shrink-0 items-center gap-2 font-display text-sm font-semibold uppercase md:mt-2"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            Awards
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="max-w-[510px] font-display text-[clamp(42px,4.5vw,56px)] font-semibold uppercase leading-[1.02] text-[var(--color-text-primary)]"
          >
            Award Winning
            <br />
            Designs Backed
            <br />
            By Recognition
          </motion.h2>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT ARCHITECTURE IMAGE */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative lg:col-span-3"
          >
            <div className="aspect-[0.72/1] overflow-hidden rounded-lg">
              <img
                src="/images/award-main.avif"
                alt="Contemporary coastal architectural residence"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>

          {/* MIDDLE CONTENT */}
          <div className="flex flex-col gap-10 lg:col-span-2">
            {/* SECOND IMAGE */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="overflow-hidden rounded-lg"
            >
              <div className="aspect-[1.05/1]">
                <img
                  src="/images/award-secondary.avif"
                  alt="Luxury modern residential architecture"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* EXPERIENCE BADGE */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-auto flex items-center gap-4"
            >
              <div className="flex h-[110px] w-[110px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary)]">
                <span className="mt-7 text-[85px] font-display font-extrabold text-white">
                  17
                </span>
              </div>

              <h3 className="max-w-[145px] font-display text-2xl font-semibold uppercase leading-[1.05]">
                Years of Experience
              </h3>
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col lg:col-span-7">
            {/* AWARDS LIST */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col"
            >
              {awards.map((award) => (
                <motion.div
                  variants={itemVariants}
                  key={award.title}
                  className="grid grid-cols-[1.5fr_0.45fr_0.8fr] items-center gap-3 border-b border-[var(--color-border)] py-5 md:py-6"
                >
                  <h3 className="max-w-[320px] font-display text-base font-semibold uppercase leading-[1.05] tracking-[-0.025em] text-[var(--color-text-primary)] md:text-lg">
                    {award.title}
                  </h3>

                  <span className="text-center text-sm font-medium text-[var(--color-text-primary)] md:text-base">
                    {award.year}
                  </span>

                  <span className="text-right text-sm text-[var(--color-text-secondary)] md:text-base">
                    {award.category}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* SIGNATURE AND BRAND STATEMENT */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-auto ml-auto flex flex-col gap-5 pt-12 md:pt-16"
            >
              <motion.div variants={itemVariants}>
                {/* <p className="font-serif text-2xl italic tracking-tight text-[var(--color-text-secondary)]">
                  S M Arch Studio
                </p> */}
                <img
                  src="/images/signature.png"
                  alt=""
                  width={120}
                  // height={80}
                />
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="max-w-[480px] text-lg leading-[1.7] tracking-tight text-[var(--color-text-primary)] md:text-xl"
              >
                Building gorgeous spaces that combine excellence, purpose, and
                inspiration.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
