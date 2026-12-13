import { motion } from "framer-motion";

const word = {
  hidden: { y: "110%", opacity: 0 },
  visible: ({ index, stagger, delay }) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: delay + index * stagger },
  }),
};

/**
 * Word-by-word masked reveal. Screen readers get the full text once via aria-label.
 * `as` sets the wrapping element (h1, h2, p...).
 */
const RevealText = ({ text, as = "span", className = "", wordClassName = "", stagger = 0.06, delay = 0, immediate = false }) => {
  const Tag = motion[as] || motion.span;
  const words = String(text).split(" ");
  const trigger = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, amount: 0.5 } };

  return (
    <Tag aria-label={text} className={className} initial="hidden" {...trigger}>
      {words.map((item, index) => (
        <span key={`${item}-${index}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span className={`inline-block ${wordClassName}`} variants={word} custom={{ index, stagger, delay }}>
            {item}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default RevealText;
