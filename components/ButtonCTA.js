import { motion } from "framer-motion";

export function ButtonCTA({ text, href }) {
  return (
    <motion.a 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      href={href}
      className="btn btn-primary px-6 py-3"
    >
      {text}
    </motion.a>
  );
}
