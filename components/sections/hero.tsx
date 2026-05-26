"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Hero() {

  return (
    <section className="pt-36 pb-20">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity:0, y:40 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:0.7 }}
        >

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Hello, I’m
            <span className="block text-blue-500">
              Muhammad yusuf mustofa
            </span>
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Frontend Developer with a passion for creating beautiful and functional web applications. I specialize in React and Next.js, and I’m always eager to learn new technologies and improve my skills.
          </p>

          

        </motion.div>

        <motion.div
          initial={{ opacity:0, scale:0.8 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ duration:0.7 }}
          className="flex justify-center"
        >

          <div className="bg-white p-4 rounded-3xl shadow-xl">

            <Image
              src="/yusuf.jpeg"
              alt="profile"
              width={350}
              height={350}
              className="rounded-3xl"
            />

          </div>

        </motion.div>

      </div>

    </section>
  )
}