import React from 'react';
import './OurService.css';
import assets from '../assets/assets';
import ServiceCard from '../Components/ServiceCard';
import { motion } from 'framer-motion';

function OurServices() {
  const services = [
    {
      icon: assets.ads_icon,
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage and grow your business."
    },
    {
      icon: assets.social_icon,
      title: "Social Media",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage and grow your business."
    },
    {
      icon: assets.content_icon,
      title: "Content Writing",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage and grow your business."
    },
    {
      icon: assets.marketing_icon,
      title: "Content Marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage and grow your business."
    }
  ];
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.85, rotateX: -20 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { type: "spring", stiffness: 120, damping: 14, mass: 0.8 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -30, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
  },
};

return (
  <motion.div
    className="Maindiv"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
  >
    <motion.h2 variants={headingVariants}>How Can We Help?</motion.h2>

    <motion.p className="p" variants={paragraphVariants}>
      From strategy to execution, we craft digital solutions <br /> that move your
      business forward.
    </motion.p>

    <motion.div
      className="divs"
      variants={containerVariants}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
    >
      {services.map((service, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{
            y: -10,
            scale: 1.04,
            transition: { type: "spring", stiffness: 300, damping: 15 },
          }}
        >
          <ServiceCard
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        </motion.div>
      ))}
    </motion.div>
  </motion.div>
);
}

export default OurServices;