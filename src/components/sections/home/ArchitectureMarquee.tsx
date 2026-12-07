import { motion } from "framer-motion";

const marqueeText = "ARCHITECTURE & INTERIOR";

export default function ArchitectureMarquee() {
  return (
    <section className="relative flex h-[280px] w-full items-center overflow-hidden bg-[var(--color-surface)]">
      {/* MOVING TYPOGRAPHY */}
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <motion.div
          className="flex w-max items-center whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 32,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center"
              aria-hidden={group === 1}
            >
              {Array.from({ length: 3 }).map((_, index) => (
                <span
                  key={index}
                  className="px-2 font-[var(--font-display)] text-[clamp(65px,8vw,120px)] font-extrabold uppercase leading-none tracking-[-0.045em] text-[var(--color-primary)]"
                >
                  {marqueeText}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* CENTER IMAGE STACK */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[235px] w-[175px] -translate-x-1/2 -translate-y-1/2">
        {/* BACK IMAGE */}
        <motion.div
          initial={{ opacity: 0, rotate: 12, y: 15 }}
          whileInView={{ opacity: 1, rotate: 8, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-surface)] shadow-md"
        >
          <img
            src="/images/marquee-1.avif"
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* MIDDLE IMAGE */}
        <motion.div
          initial={{ opacity: 0, rotate: -8, y: 15 }}
          whileInView={{ opacity: 1, rotate: -6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.35 }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-surface)] shadow-md"
        >
          <img
            src="/images/marquee-2.avif"
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* FRONT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 overflow-hidden bg-[var(--color-surface)] shadow-lg"
        >
          <img
            src="/images/marquee-3.avif"
            alt="Contemporary architectural residence"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
