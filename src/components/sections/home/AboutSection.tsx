import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--color-surface)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-[7.8%]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1.65fr_0.38fr] lg:gap-12 xl:gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 flex flex-col items-start"
          >
            {/* Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="mb-7 flex items-center gap-2 text-sm font-extrabold uppercase"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
              About Us
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="max-w-[570px] font-display text-[clamp(38px,4vw,45px)] font-medium uppercase leading-[0.99] tracking-[-0.065em] text-[var(--color-text-primary)]"
            >
              We are dedicated experts in house and office clean
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-9 max-w-[540px] text-[17px] leading-[1.8] tracking-[-0.025em] text-[var(--color-text-primary)] md:text-lg"
            >
              We're a forward-thinking architecture firm committed to creating
              designs that are not only visually stunning but also
              environmentally responsible and functional.
            </motion.p>

            {/* CTA */}
            <motion.a
              variants={itemVariants}
              href="#about-details"
              className="group mt-11 inline-flex font-display items-center gap-3 border-b border-[var(--color-primary)] pb-1 text-base font-semibold uppercase text-[var(--color-primary)]"
            >
              More About Us
              <ArrowUpRight
                size={23}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>

          {/* CENTER IMAGE COLLAGE */}
          <div className="relative">
            {/* Background Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="pointer-events-none absolute -left-[22%] top-[12%] z-0"
            >
              <div className="relative h-[310px] w-[310px] rounded-full border-[65px] border-[#f0f0f0] opacity-90 md:h-[380px] md:w-[380px] md:border-[85px]">
                <div className="absolute -right-[65px] top-[40%] h-[70px] w-[70px] rounded-full bg-[var(--color-surface)] md:-right-[85px] md:h-[90px] md:w-[90px]" />
              </div>
            </motion.div>

            <div className="relative z-10 grid grid-cols-[0.55fr_1fr] items-end gap-3 md:gap-4">
              {/* Portrait Image */}
              <motion.div
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-20 mb-0 aspect-[0.76/1] overflow-hidden rounded-lg"
              >
                <img
                  src="/images/about-person.avif"
                  alt="Architect working on a project"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </motion.div>

              {/* Main Architecture Image */}
              <motion.div
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative aspect-[0.76/1] overflow-hidden rounded-lg"
              >
                <img
                  src="/images/about-house.avif"
                  alt="Contemporary luxury architectural residence"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            </div>
          </div>

          {/* RIGHT STATISTICS */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 flex flex-col justify-between gap-10 lg:gap-12"
          >
            {stats.map((stat) => (
              <motion.div
                variants={itemVariants}
                key={stat.number}
                className="flex flex-col"
              >
                <div className="flex items-baseline">
                  <span className="text-[clamp(42px,4vw,64px)] font-display font-semibold leading-none  text-[var(--color-primary)]">
                    {stat.number}
                  </span>
                  <span className="ml-1 text-3xl font-light">
                    {stat.suffix}
                  </span>
                </div>

                <p className="mt-3 max-w-[130px] text-lg leading-[1.6] tracking-tight text-[var(--color-text-primary)]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
