import { motion } from "framer-motion";
import Biriyani from "../assets/biriyanithali.png";
import deliveryMan from "../assets/deliveryman.png";
import etiquette from "../assets/table-etiquette.png";
import pickUp from "../assets/pickupdelivery.png";

function Slide2() {
  return (
    <motion.section
      className="section  h-screen border-4 border-red-500 bg-[#F8EEDB] px-10 py-8 flex flex-col justify-between overflow-hidden"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* 🔸 EXPERIENCE Text - top background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[25%] overflow-hidden z-0">
        <h1 className="text-[10rem] font-Bebas Neue text-[#6b5b4b] opacity-20 -mt-[20%] leading-none text-center tracking-widest">
          EXPERIENCE
        </h1>
      </div>

      {/* 🔹 Main Content Row */}
      <div className="relative z-10  flex flex-col lg:flex-row items-center justify-between gap-2 mt-20">
        {/* 🍽️ Left: Image */}
        <div className="flex-1 flex justify-center">
          <img src={Biriyani} alt="Biriyani Thali" className="max-h-[400px] object-contain rounded-full" />
        </div>

        {/* 📝 Right: Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-3">
            WONDERFUL DINE-IN <br /> EXPERIENCE & FOOD
          </h2>
          <p className="text-gray-600 mb-5 max-w-md mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet consectetur adipiscing elit do eiusmod
            tempor incididunt ut labore et dolore magna minim veniam nostrud exercitation.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button className="bg-black text-white px-6 py-2 rounded-xl hover:bg-yellow-500 transition">
              ABOUT RESTAURANT
            </button>
            <div className="flex items-center gap-2">
              <button className="bg-none text-black px-6 py-2 rounded-xl hover:bg-yellow-500 transition">📞 9078221010</button>
            </div>
          </div>
        </div>
      </div>

      {/* 🔻 Features Section */}
      <div className="relative z-10 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {/* Feature 1 */}
        <div className="flex flex-col items-center">
          <img src={deliveryMan} alt="Fast Delivery" className="h-14 mb-2  border-black rounded-full shadow-md hover:shadow-8xl" />
          <p className="font-bold">FAST DELIVERY</p>
          <p className="text-sm text-gray-500">Within 30 minutes</p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center">
          <img src={etiquette} alt="Absolute Dining" className="h-14 mb-2" />
          <p className="font-bold">ABSOLUTE DINING</p>
          <p className="text-sm text-gray-500">Best biriyani restaurant</p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center">
          <img src={pickUp} alt="Pickup" className="h-14 mb-2" />
          <p className="font-bold">PICKUP DELIVERY</p>
          <p className="text-sm text-gray-500">Grab your food order</p>
        </div>
      </div>
    </motion.section>
  );
}

export default Slide2;
