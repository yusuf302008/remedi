import { experiences } from "@/data/experience"

export default function Experience() {

  return (
    <section
      id="experience"
      className="py-20"
    >

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Experience
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {experiences.map((item, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-md hover:-translate-y-2 duration-300"
            >

              <h3 className="text-2xl font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-purple-600 mb-4">
                {item.year}
              </p>

              <p className="text-gray-600">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}