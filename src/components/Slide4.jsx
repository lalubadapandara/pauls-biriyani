import { motion } from "framer-motion";
import cafe from "../assets/thepauls.png";

function Slide4() {
  return (
    <motion.section
      className="section h-screen bg-[#E74F22] "
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full text-center pt-2">
        <h1 className="text-4xl font-bold text-white">OUR STORY</h1>
        <h2 className="text-2xl text-gray-600 mt-2">Our Journey From Zero To One</h2>
      </div>


      
      <div className="w-full  px-12 pl-12 flex flex-col md:flex-row gap-0 items-center md:items-start justify-between ">
       <div className="max-w-md ">
            <h3 className="text-3xl font-black mb-4">THE BEGINNING</h3>
            <p className="mb-4 text-sm md:text-base leading-relaxed">Growing up in a family that treasured food traditions, I learned that cooking isn't just about ingredients - it's about love, patience, and respect for the craft. My grandmother's recipes became my foundation, but my journey was just beginning.</p>
            <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition">WATCH NOW</button>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img src={cafe} alt="Cafe Photo" className="w-full max-w-md shadow-lg rounded-lg "/>
        </div>
      </div>
      
    </motion.section>
    
  );
}

export default Slide4;
