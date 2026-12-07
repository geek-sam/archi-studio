import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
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

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 45,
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

const values = [
  {
    title: "Human Centered Design",
    description:
      "We believe great architecture starts with understanding how people live, work, and interact. Our designs enhance comfort, usability.",
    image: "/images/value-human-centered.avif",
    type: "text",
  },
  {
    title: "Sustainability Driven Approach",
    image: "/images/value-sustainability.avif",
    type: "image",
  },
  {
    title: "Client-Centered Collaborative Process",
    image: "/images/value-collaboration.avif",
    type: "image",
  },
  {
    title: "Proven Award-Winning Excellence",
    image: "/images/value-awards.avif",
    type: "image",
  },
];

export default function ValuesSection() {
  return (
    <section
      id="values"
      className="overflow-hidden bg-white py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-[7.5%]">
        {/* SECTION HEADING */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 flex items-center justify-center gap-3 md:mb-20 lg:mb-24 lg:gap-5"
        >
          <motion.div
            variants={itemVariants}
            className="flex shrink-0 items-center gap-2 font-[var(--font-display)] text-xs font-bold uppercase md:text-sm"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            What Sets Us Apart
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="max-w-[500px] text-center font-[var(--font-display)] text-[clamp(34px,4vw,58px)] font-extrabold uppercase leading-[1.12] tracking-[-0.065em] text-[var(--color-text-primary)]"
          >
            Built On
            <br />
            Values, Defined
            <br />
            By Excellence
          </motion.h2>
        </motion.div>

        {/* VALUES GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-0"
        >
          {values.map((item, index) => (
            <motion.article
              key={item.title}
              variants={containerVariants}
              className={`flex min-w-0 flex-col ${
                index === 1 || index === 3 ? "lg:mt-[100px]" : "lg:mt-0"
              }`}
            >
              {/* CARD IMAGE */}
              <motion.div
                variants={imageVariants}
                className={`group relative w-full overflow-hidden rounded-lg ${
                  item.type === "text"
                    ? "aspect-[0.85/1] sm:aspect-[0.85/1]"
                    : "aspect-[0.85/1]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* DARK TEXT CARD */}
                {item.type === "text" && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />

                    <div className="relative z-10 flex h-full flex-col p-6 md:p-7 lg:p-6 xl:p-8">
                      <motion.h3
                        variants={itemVariants}
                        className="max-w-[230px] font-[var(--font-display)] text-xl font-bold uppercase leading-[1.05] tracking-[-0.045em] text-white md:text-2xl"
                      >
                        {item.title}
                      </motion.h3>

                      <motion.p
                        variants={itemVariants}
                        className="mt-8 max-w-[240px] text-sm leading-[1.85] tracking-tight text-white/90 md:text-base"
                      >
                        {item.description}
                      </motion.p>
                    </div>
                  </>
                )}
              </motion.div>

              {/* IMAGE CARD TITLE */}
              {item.type === "image" && (
                <motion.h3
                  variants={itemVariants}
                  className="mt-4 max-w-[280px] pl-1 font-[var(--font-display)] text-xl font-bold uppercase leading-[1.12] tracking-[-0.045em] text-[var(--color-text-primary)] md:text-2xl"
                >
                  {item.title}
                </motion.h3>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
