import { motion, type Variants } from "framer-motion";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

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

const offices = [
  {
    city: "Canada",
    address: (
      <>
        212 King Street West, 6th Floor,
        <br />
        Toronto (Ontario)
      </>
    ),
    phone: "+44 20 7946 0958",
    email: "contact@newwallet.com",
  },
  {
    city: "London",
    address: (
      <>
        212 King Street West, 6th Floor,
        <br />
        Toronto (Ontario)
      </>
    ),
    phone: "+44 20 7946 0958",
    email: "contact@newwallet.com",
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Frontend-only email fallback.
    const mailto = `mailto:contact@optik.com?subject=${encodeURIComponent(
      formData.subject || "Website Inquiry",
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    )}`;

    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="overflow-hidden bg-[var(--color-background)]"
    >
      {/* TOP CONTACT INFORMATION */}
      <div className="mx-auto max-w-[1600px] px-[7.5%] pb-20 pt-20 md:pb-24 md:pt-24 lg:pb-24 lg:pt-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          {/* SECTION HEADING */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center gap-2 font-display text-sm font-bold uppercase"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
              Get To Know Us
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="max-w-[490px] font-display text-[clamp(42px,4vw,62px)] font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-[var(--color-text-primary)]"
            >
              Contact Us Our Offices Around The World.
            </motion.h2>
          </motion.div>

          {/* OFFICE DETAILS */}
          {offices.map((office) => (
            <motion.div
              key={office.city}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col"
            >
              <motion.h3
                variants={itemVariants}
                className="mb-2 font-display text-2xl font-bold uppercase tracking-tight"
              >
                {office.city}
              </motion.h3>

              <motion.p
                variants={itemVariants}
                className="text-base leading-[1.8] text-[var(--color-text-secondary)] md:text-lg"
              >
                {office.address}
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="my-5 h-px w-full bg-[var(--color-border)]"
              />

              <motion.a
                variants={itemVariants}
                href={`tel:${office.phone.replace(/\s/g, "")}`}
                className="text-base leading-[1.8] transition-opacity hover:opacity-50 md:text-lg"
              >
                {office.phone}
              </motion.a>

              <motion.a
                variants={itemVariants}
                href={`mailto:${office.email}`}
                className="text-base leading-[1.8] transition-opacity hover:opacity-50 md:text-lg"
              >
                {office.email}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ARCHITECTURE IMAGE */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative h-[480px] w-full overflow-hidden md:h-[600px] lg:h-[680px]"
        >
          <img
            src="/images/contact-architecture.jpg"
            alt="Contemporary luxury villa with swimming pool"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        {/* OVERLAPPING CONTACT FORM */}
        <div className="relative z-10 mx-auto -mt-16 w-[90%] max-w-[680px] md:-mt-24 lg:-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 65 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-lg bg-[var(--color-surface)] px-6 py-10 shadow-xl md:px-12 md:py-14 lg:px-16"
          >
            <div className="mb-9">
              <div className="mb-5 flex items-center gap-2 font-display text-sm font-bold uppercase">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
                Contact Form
              </div>

              <h3 className="font-display text-3xl font-semibold uppercase leading-tight tracking-[-0.055em] md:text-4xl">
                Let's Start A Conversation.
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                Tell us about your project. We'd love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* NAME AND EMAIL */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold"
                  >
                    Your Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full border-b border-[var(--color-border)] bg-transparent py-3 text-base outline-none transition-colors placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full border-b border-[var(--color-border)] bg-transparent py-3 text-base outline-none transition-colors placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)]"
                  />
                </div>
              </div>

              {/* SUBJECT */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is your project about?"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full border-b border-[var(--color-border)] bg-transparent py-3 text-base outline-none transition-colors placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)]"
                />
              </div>

              {/* MESSAGE */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none border-b border-[var(--color-border)] bg-transparent py-3 text-base outline-none transition-colors placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)]"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="group mt-3 flex w-fit items-center gap-4 rounded-lg bg-[var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-6"
              >
                Send Message
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--color-primary)] transition-transform duration-300 group-hover:rotate-[-45deg]">
                  <ArrowRight size={18} />
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
