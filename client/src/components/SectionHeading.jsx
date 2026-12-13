import { motion } from "framer-motion";

import RevealText from "./RevealText";

const SectionHeading = ({ eyebrow, title, subtitle, align = "left" }) => {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`mb-14 flex max-w-3xl flex-col ${alignment}`}>
      <motion.p
        className="eyebrow flex items-center gap-3"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-sky-300" aria-hidden="true" />
        {eyebrow}
      </motion.p>
      <RevealText
        as="h2"
        text={title}
        className="mt-4 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.05] text-white"
      />
      {subtitle && (
        <motion.p
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeading;
