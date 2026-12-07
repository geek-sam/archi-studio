import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";

interface Service {
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  secondaryImage: string;
}

const services: Service[] = [
  {
    number: "01",
    title: "Conceptual Design",
    description: "We turn ideas into reality with innovative design",
    tags: ["Architecture", "Design"],
    image: "/images/service-concept.avif",
    secondaryImage: "/images/service-concept-2.avif",
  },
  {
    number: "02",
    title: "Interior Architecture",
    description: "We turn ideas into reality with innovative design",
    tags: ["Interior Design", "Archilovers"],
    image: "/images/service-interior.avif",
    secondaryImage: "/images/service-interior-2.avif",
  },
  {
    number: "03",
    title: "Urban Planning",
    description: "We turn ideas into reality with innovative design",
    tags: ["Architecture", "Design"],
    image: "/images/service-urban.avif",
    secondaryImage: "/images/service-urban-2.avif",
  },
  {
    number: "04",
    title: "Renovations & Restorations",
    description: "We turn ideas into reality with innovative design",
    tags: ["Architecture", "Design"],
    image: "/images/service-renovation.avif",
    secondaryImage: "/images/service-renovation-2.avif",
  },
];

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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);

  const active = services[activeService];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[var(--color-background)] py-24 md:py-32 lg:py-36"
    >
      <div className="relative mx-auto min-h-[850px] max-w-[1450px] px-[7.5%]">
        {/* TOP CONTENT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* SECTION HEADING */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-10 lg:col-span-4"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center gap-2 font-display text-sm font-semibold uppercase"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
              Services
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="max-w-[470px] font-display text-[clamp(42px,4vw,65px)] font-semibold uppercase leading-[0.98] tracking-[-0.06em] text-[var(--color-text-primary)]"
            >
              Architectural Services Tailored To Your Need.
            </motion.h2>
          </motion.div>

          {/* FIRST IMAGE PREVIEW */}
          <div className="relative lg:col-span-4">
            <img
              src="/images/service-banner.avif"
              alt=""
              className="relative mx-auto aspect-[1.1/1] w-full max-w-[290px] overflow-hidden rounded-lg lg:mx-0 object-cover"
            />
          </div>

          {/* TESTIMONIAL / BRAND STATEMENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-start lg:col-span-4 lg:pl-5"
          >
            <motion.div variants={itemVariants}>
              <img
                src="/images/team-avatar.avif"
                alt="Studio team member"
                className="h-14 w-14 rounded-full object-cover"
              />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[300px] text-base leading-[1.75] tracking-tight text-[var(--color-text-primary)] md:text-lg"
            >
              We believe in creating meaningful, lasting connections through
              digital innovation whether it’s
            </motion.p>
          </motion.div>
        </div>

        {/* LOWER CONTENT */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* SERVICES LIST */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-8"
          >
            {services.map((service, index) => (
              <motion.button
                variants={itemVariants}
                key={service.number}
                type="button"
                onMouseEnter={() => setActiveService(index)}
                onFocus={() => setActiveService(index)}
                onClick={() => setActiveService(index)}
                className={`group relative grid w-full grid-cols-[0.65fr_1.2fr_1fr] items-center gap-4 border-b border-[var(--color-border)] px-1 py-7 text-left transition-all duration-300 md:py-8 ${
                  activeService === index
                    ? "rounded-xl border-none bg-[var(--color-surface)] px-3 shadow-sm md:px-4 "
                    : "hover:bg-[var(--color-surface)]/70"
                }`}
              >
                {/* NUMBER */}
                <span
                  className={`font-display text-[clamp(55px,7vw,105px)] font-medium leading-none  transition-colors duration-300 ${
                    activeService === index
                      ? "text-transparent [-webkit-text-stroke:1px_var(--color-border)]"
                      : "text-transparent [-webkit-text-stroke:1px_var(--color-border)]"
                  }`}
                >
                  {service.number}
                </span>

                {/* TITLE AND DESCRIPTION */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-lg font-bold uppercase leading-[1.05] tracking-[-0.035em] text-[var(--color-text-primary)] md:text-xl">
                    {service.title}
                  </h3>

                  <p className="max-w-[220px] text-sm leading-[1.7] text-[var(--color-text-primary)] md:text-[15px]">
                    {service.description}
                  </p>
                </div>

                {/* CATEGORY TAGS */}
                <div className="flex flex-wrap items-center justify-start gap-2 md:justify-end">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="whitespace-nowrap rounded-md bg-[var(--color-surface)] px-3 py-2 font-display text-xs font-bold uppercase text-[var(--color-text-primary)] md:text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ACTIVE INDICATOR */}
                {/* <motion.span
                  initial={false}
                  animate={{
                    scaleX: activeService === index ? 1 : 0,
                    opacity: activeService === index ? 1 : 0,
                  }}
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[var(--color-primary)]"
                /> */}
              </motion.button>
            ))}
          </motion.div>

          {/* SECOND IMAGE PREVIEW */}
          <div className="relative lg:col-span-4 lg:pl-5">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto aspect-[1.05/1] w-full max-w-[330px] overflow-hidden rounded-lg lg:mx-0"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.image}
                  src={active.image}
                  alt={`${active.title} secondary project preview`}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
