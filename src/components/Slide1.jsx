import { motion } from "framer-motion";
import biriyaniBg from "../assets/bgmainpage.png"; // import the image

function Slide1() {
  return (
    <motion.section
      className="section h-screen w-full bg-cover bg-center bg-no-repeat relative flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${biriyaniBg})` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >

    </motion.section>
  );
}

export default Slide1;
