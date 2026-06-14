import React from "react";
import "./OurWork.css";
import WorkCard from "../Components/Workcard";
import WorkData from "../Components/Workdata";
import { motion } from "framer-motion";

function OurWork() {
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9, rotateX: -15 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
      mass: 0.8,
    },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

return (
  <div className="MainWork">
    <h2>Our Work</h2>
    <motion.p
      className="pa"
      variants={paragraphVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      From strategy to execution, we craft digital solutions that move
      <br />
      your business forward
    </motion.p>

    <motion.div
      className="cards"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      style={{ perspective: 1000 }}
    >
      {WorkData.map((item, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{
            y: -8,
            scale: 1.03,
            transition: { type: "spring", stiffness: 300, damping: 20 },
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <WorkCard
            image={item.image}
            title={item.title}
            description={item.description}
          />
        </motion.div>
      ))}
    </motion.div>
  </div>
);
}

export default OurWork;