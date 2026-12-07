import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.2,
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

const titleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 100,
    clipPath: "inset(100% 0 0 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0 0 0)",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.65,
    },
  },
};

const clients = [
  { name: "ROOT PAI", mark: "◈" },
  { name: "DEAN TADNAI", mark: "△" },
  { name: "MEDJA", mark: "卄" },
  { name: "KERALA", mark: "SK" },
  { name: "NICK ANNES", mark: "◢" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full bg-[var(--color-background)]">
      {/* Main Hero */}
      <div className="relative min-h-[720px] h-[768px] max-h-[880px]">
        {/* Background Architecture Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="/images/hero-house.avif"
            alt="Modern contemporary architectural house"
            className="absolute right-0 top-[1%] object-cover object-center"
          />

          {/* Image blending */}
          {/* <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-background)] via-[var(--color-background)]/85 to-transparent" /> */}

          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-[var(--color-background)]/20" />
        </motion.div>

        {/* Hero Description */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="absolute left-[10.2%] top-[26%] z-20 max-w-[250px]"
        >
          <motion.p
            variants={itemVariants}
            className="text-[17px] leading-[1.8] tracking-tight text-[var(--color-text-primary)]"
          >
            From concept to completion, we specialize in blending creativity
            with functionality.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href="#projects"
            className="mt-11 inline-flex items-center gap-3 rounded-lg bg-[var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-5"
          >
            Explore Our Work
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
              <ArrowRight size={17} />
            </span>
          </motion.a>
        </motion.div>

        {/* Main Typography */}
        <div className="absolute bottom-[12%] left-0 z-20 w-full overflow-hidden px-[10.2%]">
          <motion.h1
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            className="whitespace-nowrap font-display text-[clamp(76px,12vw,160px)] font-medium leading-[1] tracking-[-0.025em]  text-[var(--color-primary)]"
          >
            DREEM STUDIO
          </motion.h1>
        </div>
      </div>

      {/* Client Logo Strip */}
      <div className="relative z-30 -mt-1 rotate-1 bg-[var(--color-secondary)] text-white">
        <div className="relative flex min-h-[145px] items-center gap-12 px-[10.5%] py-8 max-md:flex-col max-md:items-start max-md:gap-6 max-md:px-[7%]">
          {/* Angled Top Edge */}
          {/* <div
            className="absolute -top-[38px] left-0 h-[40px] w-full bg-[var(--color-secondary)]"
            style={{
              clipPath: "polygon(0 0, 100% 100%, 100% 100%, 0 100%)",
            }}
          /> */}

          {/* Static Description */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-[210px] shrink-0 text-lg leading-[1.65] text-white/75"
          >
            Where architecture meets innovation and craftsmanship
          </motion.p>

          {/* Client Logos */}
          {/* <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-1 flex-wrap items-center justify-end gap-x-10 gap-y-6"
          >
            {clients.map((client) => (
              <motion.div
                variants={itemVariants}
                key={client.name}
                className="flex items-center gap-2 whitespace-nowrap text-white/65 transition-colors duration-300 hover:text-white"
              >
                <span className="text-3xl font-bold">{client.mark}</span>
                <span className="text-[11px] font-bold uppercase tracking-tight">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </motion.div> */}

          {/* Client Logo Marquee */}
          <div className="relative flex-1 min-w-0 overflow-hidden">
            <motion.div
              className="flex w-max items-center"
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                duration: 25,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex shrink-0 items-center gap-3 px-8 text-white/65 transition-colors duration-300 hover:text-white"
                >
                  <span className="text-4xl font-bold">{client.mark}</span>

                  <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wide">
                    {client.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
