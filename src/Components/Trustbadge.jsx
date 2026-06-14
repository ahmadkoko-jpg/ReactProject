import { motion } from "framer-motion";

function TrustedBadge() {
  return (
    <motion.div
  className="trusted-badge"
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 0.5,
    type: "spring",
    stiffness: 120,
  }}
  viewport={{ once: true }}
  whileHover={{
    scale: 1.05,
    y: -3,
  }}
>
  <div className="avatars">
    <motion.img
      src="https://i.pravatar.cc/100?img=1"
      alt=""
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.1 }}
      viewport={{ once: true }}
    />

    <motion.img
      src="https://i.pravatar.cc/100?img=2"
      alt=""
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      viewport={{ once: true }}
    />

    <motion.img
      src="https://i.pravatar.cc/100?img=3"
      alt=""
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      viewport={{ once: true }}
    />
  </div>

  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 0.4 }}
    viewport={{ once: true }}
  >
    Trusted by 10k+ people
  </motion.p>
</motion.div>
  );
}

export default TrustedBadge;