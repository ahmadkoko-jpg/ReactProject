import React from 'react';
import { motion } from 'framer-motion'

function ServiceCard({ icon, title, description }) {
  return (
   <motion.div
  className="service-card"
  initial={{
    opacity: 0,
    y: 120,
    scale: 0.7,
    rotateX: 60,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
  }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{
    duration: 0.8,
    type: "spring",
    stiffness: 100,
    damping: 12,
  }}
  whileHover={{
    scale: 1.05,
    y: -12,
  }}
>
  <motion.div
    className="icon-box"
    initial={{ scale: 0, rotate: -180 }}
    whileInView={{ scale: 1, rotate: 0 }}
    viewport={{ once: true }}
    transition={{
      delay: 0.2,
      type: "spring",
      stiffness: 180,
    }}
    whileHover={{
      rotate: 360,
      scale: 1.2,
    }}
  >
    <img src={icon} alt={title} />
  </motion.div>

  <motion.div
    className="content"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      delay: 0.35,
      duration: 0.5,
    }}
  >
    <h3>{title}</h3>
    <p>{description}</p>
  </motion.div>
</motion.div>
  );
}

export default ServiceCard;