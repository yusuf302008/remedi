"use client";

import { portfolios } from "@/data/portofolio";
import { PortfolioType } from "@/types";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function PortOfolio() {

  const [selected, setSelected] =
    useState<PortfolioType | null>(null);

  return (

    <section
      id="portofolio"
      className="py-20 bg-white"
    >

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Portofolio
        </h2>

        {/* CARD */}

        <div className="grid md:grid-cols-3 gap-6">

          {portfolios.map((item, index) => (

            <motion.div
              whileHover={{ scale: 1.03 }}
              key={index}
              onClick={() => setSelected(item)}
              className="
                bg-gray-100
                rounded-3xl
                overflow-hidden
                cursor-pointer
                shadow-md
              "
            >

              <div className="relative w-full h-56">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.category}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* MODAL */}

      {selected && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-6">

          <div className="bg-white max-w-lg w-full rounded-3xl overflow-hidden relative">

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setSelected(null)}
              className="
                absolute
                top-4
                right-4
                z-50
                w-10
                h-10
                rounded-full
                bg-white
                shadow-lg
                flex
                items-center
                justify-center
                text-2xl
                font-bold
                hover:scale-110
                duration-200
              "
            >
              ×
            </button>

            {/* IMAGE */}

            <div className="relative w-full h-72">

              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
              />

            </div>

            {/* CONTENT */}

            <div className="p-8">

              <h3 className="text-3xl font-bold mb-4">
                {selected.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {selected.desc}
              </p>

              <button className="gradient text-white px-6 py-3 rounded-2xl hover:scale-105 duration-300">
                Visit Project
              </button>

            </div>

          </div>

        </div>

      )}

    </section>

  );
}