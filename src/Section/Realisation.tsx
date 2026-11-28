import SectionHeader from "@/Component/SectionHeader"
import { projects } from "@/data"
import { ExternalLink } from "lucide-react"

const Realization = () => {
  return (
    <section className="section projects-section" id="realisations">
      <div className="container">
        <div className="projects-heading">
          <SectionHeader
            eyebrow="Portfolio"
            title="Nos réalisations"
            description="Découvrez quelques projets développés avec passion."
            align="left"
          />
          <p>Des expériences numériques pensées pour répondre à des besoins concrets.</p>
        </div>
        <div className="projects-grid">
          {projects.map(({ icon: Icon, ...project }) => (
            <article className="project-card" key={project.title}>
              <div className={`project-art ${project.className}`}>
                <span className="project-no">{project.index}</span>
                <div className="project-browser">
                  <div className="browser-bar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="browser-ui">
                    <Icon size={42} />
                    <span />
                    <span />
                    <div>
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <span className="concept-label">APERÇU CONCEPTUEL</span>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.url} target="_blank" rel="noreferrer">
                  Voir le projet <ExternalLink size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Realization;