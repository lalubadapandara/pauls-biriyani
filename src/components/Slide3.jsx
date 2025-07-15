import { motion } from "framer-motion";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";

function Slide3() {
  return (
    <motion.section
      className="section h-screen bg-[#DDEEFF] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center max-w-xl px-6">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Slide 3</h1>
        <p className="text-gray-600">
          Ye Humse Nahi Ho Payega
        </p>
      </div>
    </motion.section>
  );
}

export default Slide3;
