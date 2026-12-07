import { motion, type Variants } from "framer-motion";

interface BlogPost {
  date: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}

const blogPosts: BlogPost[] = [
  {
    date: "Aug 04, 2025",
    category: "Architecture",
    title: "Top 5 Modern Architecture Trends in 2025",
    image: "/images/blog-architecture.avif",
    alt: "Contemporary sculptural architecture illuminated at night",
    href: "#blog-1",
  },
  {
    date: "Aug 04, 2025",
    category: "Wellbeing",
    title: "How Architecture Impacts Mental Wellbeing",
    image: "/images/blog-wellbeing.avif",
    alt: "Modern residential architecture surrounded by greenery",
    href: "#blog-2",
  },
  {
    date: "Aug 04, 2025",
    category: "Award",
    title: "The Story of Our Award Winning Project",
    image: "/images/blog-award.avif",
    alt: "Minimalist sculptural architecture with swimming pool",
    href: "#blog-3",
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
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BlogSection() {
  return (
    <section
      id="insights"
      className="overflow-hidden bg-[var(--color-surface)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-[7.5%]">
        {/* SECTION HEADING */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 flex items-start justify-center gap-4 md:mb-16 lg:mb-20"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="mt-4 flex shrink-0 items-center gap-2 font-[var(--font-display)] text-sm font-bold uppercase md:mt-5 md:text-base"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            Insights
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="max-w-[480px] font-[var(--font-display)] text-[clamp(42px,4.5vw,65px)] font-extrabold uppercase leading-[1.02] tracking-[-0.065em] text-[var(--color-text-primary)]"
          >
            Latest
            <br />
            Thought From
            <br />
            The Studio
          </motion.h2>
        </motion.div>

        {/* BLOG GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {blogPosts.map((post) => (
            <motion.article
              variants={containerVariants}
              key={post.title}
              className="group flex min-w-0 flex-col"
            >
              {/* BLOG IMAGE */}
              <motion.a
                variants={imageVariants}
                href={post.href}
                className="relative block aspect-[1.04/0.96] overflow-hidden rounded-lg bg-[#eeeeee]"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
              </motion.a>

              {/* DATE AND CATEGORY */}
              <motion.div
                variants={itemVariants}
                className="mt-5 flex flex-wrap items-center gap-3"
              >
                <span className="text-base tracking-tight text-[var(--color-text-secondary)] md:text-lg">
                  {post.date}
                </span>

                <span className="rounded-full border border-[var(--color-primary)] px-3 py-1 text-sm font-medium text-[var(--color-text-primary)]">
                  {post.category}
                </span>
              </motion.div>

              {/* BLOG TITLE */}
              <motion.a
                variants={itemVariants}
                href={post.href}
                className="mt-5 block"
              >
                <h3 className="max-w-[440px] font-[var(--font-display)] text-[clamp(23px,2vw,30px)] font-bold uppercase leading-[1.08] tracking-[-0.045em] text-[var(--color-text-primary)] transition-opacity duration-300 group-hover:opacity-60">
                  {post.title}
                </h3>
              </motion.a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
