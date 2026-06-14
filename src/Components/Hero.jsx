import assets from "../assets/assets";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section>
     <motion.h1
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  <motion.span
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.2 }}
    style={{ display: "inline-block" }}
  >
    Turning imagination into
  </motion.span>

  {" "}

  <motion.span
    initial={{
      scale: 0.5,
      opacity: 0,
    }}
    animate={{
      scale: 1,
      opacity: 1,
    }}
    transition={{
      delay: 0.8,
      duration: 0.6,
      type: "spring",
    }}
  >
    digital
  </motion.span>

  {" "}impact.
</motion.h1>
      <p>
        Creating meaningful connections and turning big ideas
        <br />
        into interactive digital experiences.
      </p>

      {/* HERO IMAGE WITH SCROLL ANIMATION */}
     <motion.div
  className="mainImg"
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <img src={assets.hero_img} alt="hero" />
</motion.div>
    </section>
  );
}

export default Hero;