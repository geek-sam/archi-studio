import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

interface Project {
  title: string;
  location: string;
  image: string;
  alt: string;
  metaPosition: "top" | "bottom";
}

const projects: Project[] = [
  {
    title: "Modern Urban Home",
    location: "San Francisco, CA",
    image: "/images/project-home.avif",
    alt: "Minimal modern urban living room",
    metaPosition: "bottom",
  },
  {
    title: "Luxury Corporate Office Tower",
    location: "New York City, NY",
    image: "/images/project-office.avif",
    alt: "Contemporary corporate office interior",
    metaPosition: "top",
  },
  {
    title: "Sustainable Urban Park",
    location: "Downtown Chicago, IL",
    image: "/images/project-park.avif",
    alt: "Futuristic sustainable architectural structure",
    metaPosition: "bottom",
  },
  {
    title: "Elegant Luxury Beachfront Resort",
    location: "Malibu, CA",
    image: "/images/project-resort.avif",
    alt: "Luxury beachfront architectural residence",
    metaPosition: "bottom",
  },
];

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
    y: 45,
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const image = (
    <motion.div
      variants={itemVariants}
      className="group relative aspect-square w-full overflow-hidden rounded-lg bg-[#eaeaea]"
    >
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Location Badge */}
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-md bg-white/50 px-3 py-2 text-white shadow-sm backdrop-blur-md md:left-6 md:top-7">
        <MapPin size={19} fill="white" strokeWidth={1.5} />
        <span className="whitespace-nowrap text-xs font-semibold md:text-sm">
          {project.location}
        </span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
    </motion.div>
  );

  const projectInfo = (
    <motion.div variants={itemVariants} className="flex flex-col items-start">
      <h3 className="max-w-[260px] font-display text-[23px] font-semibold uppercase leading-[1.05] tracking-[-0.045em] text-[var(--color-text-primary)] md:text-[25px]">
        {project.title}
      </h3>

      <a
        href={`#project-${index + 1}`}
        className="group mt-3 inline-flex items-center gap-3 border-b border-[var(--color-primary)] pb-1 font-display text-[17px] font-semibold uppercase leading-none text-[var(--color-primary)]"
      >
        See Full Project
        <ArrowUpRight
          size={21}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </a>
    </motion.div>
  );

  return (
    <motion.article
      variants={containerVariants}
      className="flex min-w-0 flex-col"
    >
      {project.metaPosition === "top" && (
        <div className="mb-5">{projectInfo}</div>
      )}

      {image}

      {project.metaPosition === "bottom" && (
        <div className="mt-5">{projectInfo}</div>
      )}
    </motion.article>
  );
}

export default function PortfolioSection() {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-[var(--color-surface)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-[7.5%]">
        {/* SECTION HEADING */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 flex items-start justify-center gap-4 md:mb-16 lg:mb-20"
        >
          <motion.div
            variants={itemVariants}
            className="mt-[85px] flex shrink-0 items-center gap-2 font-[var(--font-display)] text-sm font-bold uppercase md:mt-[85px] md:text-base"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            Portfolio
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="max-w-[530px] font-[var(--font-display)] text-[clamp(42px,5vw,68px)] font-extrabold uppercase leading-[1.02] tracking-[-0.065em] text-[var(--color-text-primary)]"
          >
            Explore
            <br />
            Our Newest
            <br />
            Projects Gallery
          </motion.h2>
        </motion.div>

        {/* PROJECT GALLERY */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.12fr_0.88fr_1.42fr_0.98fr] lg:gap-x-6"
        >
          {/* PROJECT 01 */}
          <motion.div variants={itemVariants} className="lg:mt-9">
            <ProjectCard project={projects[0]} index={0} />
          </motion.div>

          {/* PROJECT 02 */}
          <motion.div variants={itemVariants} className="lg:mt-[110px]">
            <ProjectCard project={projects[1]} index={1} />
          </motion.div>

          {/* PROJECT 03 */}
          <motion.div variants={itemVariants} className="lg:-mt-3">
            <ProjectCard project={projects[2]} index={2} />
          </motion.div>

          {/* PROJECT 04 */}
          <motion.div variants={itemVariants} className="lg:mt-11">
            <ProjectCard project={projects[3]} index={3} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
