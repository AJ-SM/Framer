"use client"
import Image from "next/image";
import { motion } from "motion/react"
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black gap-10">
     <motion.div initial={{rotate:0}} animate={{rotate:360}} transition={{duration:2}} className="px-10 bg-green-500 py-10 rounded-md ">
     </motion.div>

    <motion.div whileHover={{rotate:[20,-20,10,-10]}} transition={{duration:1}} className="px-10 bg-green-500 py-10 rounded-md ">
     </motion.div>

    <motion.div initial={{rotate:0}} animate={{rotate:360}} transition={{duration:2}} className="px-10 bg-green-500 py-10 rounded-md ">
     </motion.div>
      
    </div>
  );
}
