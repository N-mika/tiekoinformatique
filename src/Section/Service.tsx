import SectionHeader from "@/Component/SectionHeader"
import { services } from "@/data"
import { ArrowRight } from "lucide-react"

const Service = () => {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeader
          eyebrow="Notre expertise"
          title="Nos solutions digitales"
          description="Des solutions technologiques adaptées à vos ambitions."
        />
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description }, index) => (
            <article className="service-card" key={title}>
              <span className="card-index">0{index + 1}</span>
              <div className="service-icon">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#contact">
                En savoir plus <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Service;