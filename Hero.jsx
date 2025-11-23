
import { motion } from 'framer-motion';
export default function Hero(){ return (
  <section className="py-28 bg-gradient-to-b from-gray-900 to-black text-center">
    <div className="container mx-auto px-6">
      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-4xl md:text-5xl font-bold">Engineering intelligence into effortless experiences.</motion.h1>
      <p className="mt-4 text-gray-400">ZYXEN - Where Intelligent Software Meets Elegant Engineering</p>
    </div>
  </section>
)}
