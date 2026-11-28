import SectionHeader from "@/Component/SectionHeader"
import { process } from "@/data"

const Process = () => {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeader
          eyebrow="Notre méthode"
          title="Comment travaillons-nous ?"
          description="Un processus transparent, structuré et orienté vers le résultat."
        />
        <div className="process-grid">
          {process.map(([number, title, text], index) => (
            <article className="process-item" key={number}>
              <div className="process-top">
                <span>{number}</span>
                {index < 3 && <i />}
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

export default Process;