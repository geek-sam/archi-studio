import { motion, type Variants } from "framer-motion";

interface TeamMember {
  name: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Sarah Johnson",
    image: "/images/team-sarah.avif",
  },
  {
    name: "Michael Jonardon",
    image: "/images/team-michael.avif",
  },
  {
    name: "Michel Nilson",
    image: "/images/team-michel.avif",
  },
  {
    name: "Rajidra Patel",
    image: "/images/team-rajidra.avif",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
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

export default function TeamSection() {
  return (
    <section
      id="team"
      className="overflow-hidden bg-[var(--color-background)] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-[7.5%]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0"
        >
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.name}
              variants={cardVariants}
              className="group flex min-w-0 flex-col"
            >
              {/* MEMBER IMAGE */}
              <div
                className={`relative w-full overflow-hidden rounded-lg bg-[var(--color-surface)] ${
                  index === 0 ? "aspect-[1.02/1]" : "aspect-[0.86/1]"
                }`}
              >
                <motion.img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* MEMBER NAME */}
              <h3 className="mt-5 max-w-[180px] font-[var(--font-display)] text-xl font-bold uppercase leading-[1.08] tracking-[-0.045em] text-[var(--color-text-primary)] md:text-2xl">
                {member.name}
              </h3>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
