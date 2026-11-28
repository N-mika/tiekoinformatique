import SectionHeader from "@/Component/SectionHeader"
import { technologies } from "@/data"

const Technologi = () => {
  return (
    <section className="section technologies-section" id="technologies">
      <div className="container">
        <SectionHeader
          eyebrow="Notre stack"
          title="Les technologies que nous utilisons"
          description="Un écosystème moderne pour construire des produits rapides, fiables et évolutifs."
        />
        <div className="tech-grid">
          {technologies.map((tech) => (
            <div className="tech-item" key={tech.name}>
              <span style={{ color: tech.tone }}>{tech.mark}</span>
              <b>{tech.name}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Technologi;