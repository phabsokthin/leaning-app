import { motion } from "framer-motion";
import { BiBook } from "react-icons/bi";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070A12] text-white">

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold"
      >
        <BiBook className="text-white text-4xl" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-white/60 mt-4"
      >
        សូមរងចាំ....
      </motion.p>

      {/* loading bar */}
      <div className="w-48 h-1 bg-white/10 mt-6 overflow-hidden rounded-full">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.8 }}
        />
      </div>

    </div>
  );
}