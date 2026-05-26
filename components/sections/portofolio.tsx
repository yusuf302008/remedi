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
      className=""
    >

      <div className="">

       

        {/* CARD */}

        <div className="">

          {portfolios.map((item, index) => (

            <motion.div
             
            >

             

              <div className="">

               
              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* MODAL */}

      {selected && (

        <div className="">

          <div className="">

            {/* CLOSE BUTTON */}

           

            {/* IMAGE */}

            <div className="">

             

            </div>

            {/* CONTENT */}

            <div className="">

             

            </div>

          </div>

        </div>

      )}

    </section>

  );
}