import { experiences } from "@/data/experience"

export default function Experience() {

  return (
    <section
      id="experience"
      className="py-20"
    >

      <div className="max-w-6xl mx-auto px-6">

       

        <div className="">

          {experiences.map((item, index) => (

            <div
              key={index}
              className=""
            >

          
            </div>

          ))}

        </div>

      </div>

    </section>
  )
}