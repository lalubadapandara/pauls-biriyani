import { motion } from "framer-motion";
import etiquette from "../assets/table-etiquette.png";
import restarunt from "../assets/restarunt.png";
import incoming from "../assets/incoming-call.png";
import instagram from "../assets/instagram.png";
import location from "../assets/location.png";
import whatsapp from "../assets/whatsapp.png";
import x from "../assets/x.png";
import facebook from "../assets/facebook.png";
import pauls from "../assets/logo-paulsnav.png";

function Slide5() {
  return (
    <motion.section
      className="section h-screen bg-[#F7EBD4] "
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute top-16 left-0 w-full max-w-8xl px-8 grid grid-cols-1 md:grid-cols-4 gap-0 text-center "> {/* mb-auto pushes content up */}
        {/* ABOUT RESTAURANT */}
        <div className="flex flex-col items-center">
          <img src={restarunt} alt="Restaurant" className="size-28" />
          <h2 className="font-bold text-lg">ABOUT RESTAURANT</h2>
          <p className="text-gray-600">
            Enjoy a wonderful
            <br />
            dining experience.
          </p>
        </div>

        {/* LET'S TALK */}
        <div className="flex flex-col items-center">
          <img src={incoming} alt="Incoming Call" className="size-28" />
          <h2 className="font-bold text-lg">LET'S TALK</h2>
          <p className="text-gray-600">Phone: 1-800-222-000</p>
        </div>

        {/* BOOK A TABLE */}
        <div className="flex flex-col items-center">
          <img src={etiquette} alt="Table Etiquette" className="size-28" />
          <h2 className="font-bold text-lg">BOOK A TABLE</h2>
          <p className="text-gray-600">
            Enjoy a wonderful
            <br />
            dining experience.
          </p>
        </div>

        {/* CONTACT US */}
        <div className="flex flex-col items-center">
          <img src={location} alt="Location" className="size-28" />
          <h2 className="font-bold text-lg">CONTACT US</h2>
          <p className="text-gray-600">
            Enjoy a wonderful
            <br />
            dining experience.
          </p>
        </div>
      </div>

      {/* Footer Section - Changed to fixed */}
      <div className="absolute bottom-18 w-full border-t border-gray-300 py-4 flex flex-col md:flex-row items-center justify-between px-8 bg-[#F7EBD4] z-50"> {/* Added z-50 */}
        <p className="text-gray-700 text-sm mb-4 md:mb-0">
          &copy; Copyright 2025 Pratyush Parida
        </p>
        <img src={pauls} alt="The Paul's Logo" className="size-12" />
        <div className="flex space-x-4">
          <img src={facebook} alt="Facebook" className="h-6 w-6 cursor-pointer" />
          <img src={instagram} alt="Instagram" className="h-6 w-6 cursor-pointer" />
          <img src={x} alt="X (formerly Twitter)" className="h-6 w-6 cursor-pointer" />
          <img src={whatsapp} alt="WhatsApp" className="h-6 w-6 cursor-pointer" />
        </div>
      </div>
    </motion.section>
  );
}

export default Slide5;