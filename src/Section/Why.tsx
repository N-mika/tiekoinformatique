import SectionHeader from "@/Component/SectionHeader"
import { advantages } from "@/data"

const Why = () => {
  return (
    <section className="section why-section">
      <div className="why-glow" />
      <div className="container">
        <SectionHeader
          eyebrow="Votre partenaire digital"
          title="Pourquoi choisir TIEKO INFORMATIQUE ?"
        />
        <div className="advantages-grid">
          {advantages.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <div className="advantage-icon">
                <Icon size={23} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Why;