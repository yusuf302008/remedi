"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {

  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-purple-600">
          My Profile
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#portofolio">Portofolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {open && (
        <div className="md:hidden bg-white px-6 pb-5 space-y-4">
          <a href="#about" className="block">About</a>
          <a href="#experience" className="block">Experience</a>
          <a href="#portfolio" className="block">Portofolio</a>
          <a href="#contact" className="block">Contact</a>
        </div>
      )}

    </nav>
  )
}