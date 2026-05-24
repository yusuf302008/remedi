"use client"

import { useState } from "react"

export default function Contact() {

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="py-20"
    >

      <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-md">

        <h2 className="text-4xl font-bold mb-8">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-2xl focus:outline-purple-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-4 rounded-2xl focus:outline-purple-500"
          />

          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full border p-4 rounded-2xl focus:outline-purple-500"
          />

          <button className="gradient text-white px-8 py-4 rounded-2xl hover:scale-105 duration-300">
            Send Message
          </button>

        </form>

        {submitted && (
          <p className="text-green-600 mt-5">
            Message sent successfully!
          </p>
        )}

      </div>

    </section>
  )
}