import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  review: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "James Park",
    role: "CEO at FintechX",
    avatar: "/images/client-james.jpg",
    review:
      "Working with Witter Agency was a game-changer for our business. Their web redesign and digital marketing strategies helped us double our online sales in just 6 months. We couldn't be happier with the results!",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "Founder at Studio North",
    avatar: "/images/client-sarah.jpg",
    review:
      "The team understood our vision from the very beginning. Their attention to detail, creative approach and commitment to quality transformed our space into something truly exceptional.",
    rating: 5,
  },
  {
    name: "David Wilson",
    role: "Director at Urban Living",
    avatar: "/images/client-david.jpg",
    review:
      "From the initial concept to the final execution, the entire experience was seamless. The result exceeded our expectations and perfectly reflects our brand and values.",
    rating: 5,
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
    y: 30,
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

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = testimonials[activeIndex];

  const previous = () => {
    setActiveIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[var(--color-background)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-[7.5%]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
          {/* LEFT ARCHITECTURE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 35 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative aspect-[1.05/1] w-full overflow-hidden rounded-lg bg-[var(--color-surface)]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                // key={active.image}
                src="./images/testimonial-house.avif"
                alt="Architectural project"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </motion.div>

          {/* RIGHT TESTIMONIAL CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-center"
          >
            {/* CLIENT INFORMATION */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -12 }}
                className="flex items-center gap-4"
              >
                <motion.img
                  variants={itemVariants}
                  src={active.avatar}
                  alt={active.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div className="flex flex-col gap-1">
                  <motion.h3
                    variants={itemVariants}
                    className="font-[var(--font-display)] text-lg font-bold uppercase leading-none"
                  >
                    {active.name}
                  </motion.h3>

                  <motion.p
                    variants={itemVariants}
                    className="text-base text-[var(--color-text-secondary)] md:text-lg"
                  >
                    {active.role}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* TESTIMONIAL TEXT */}
            <div className="relative mt-10 min-h-[190px] md:mt-12 md:min-h-[190px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[clamp(19px,1.65vw,26px)] leading-[1.55] tracking-[-0.035em] text-[var(--color-text-primary)]"
                >
                  {active.review}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* RATING AND NAVIGATION */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center justify-between"
            >
              {/* Star Rating */}
              <div
                className="flex items-center gap-1"
                aria-label={`${active.rating} out of 5 stars`}
              >
                {Array.from({ length: active.rating }).map((_, index) => (
                  <span
                    key={index}
                    className="text-[23px] leading-none text-[#F5A000]"
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center bg-[#c9c9c9] text-white transition-colors duration-300 hover:bg-[var(--color-primary)]"
                >
                  <ChevronLeft size={25} strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center bg-[#c9c9c9] text-white transition-colors duration-300 hover:bg-[var(--color-primary)]"
                >
                  <ChevronRight size={25} strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
