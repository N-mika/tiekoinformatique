import SectionHeader from "@/Component/SectionHeader";
import { Code2, Rocket, ShieldCheck, Zap } from "lucide-react";

const About = ()=>{
  return (
            <section className="section about-section" id="a-propos">
          <div className="container about-grid">
            <div className="about-copy">
              <SectionHeader eyebrow="À propos" title="Qui sommes-nous ?" align="left" />
              <p className="lead">
                TIEKO INFORMATIQUE accompagne les entreprises, entrepreneurs et particuliers dans la
                réalisation de leurs projets numériques.
              </p>
              <p>
                Notre approche repose sur l’écoute, la compréhension des besoins et l’utilisation de
                technologies modernes pour concevoir des solutions fiables, évolutives et adaptées à
                chaque activité.
              </p>
              <div className="values">
                {[
                  [Rocket, "Innovation", "Des idées utiles, tournées vers demain."],
                  [ShieldCheck, "Qualité", "Une exécution soignée et durable."],
                  [Zap, "Engagement", "Votre réussite guide chaque décision."],
                ].map(([Icon, title, text]) => {
                  const ValueIcon = Icon as typeof Rocket;
                  return (
                    <div className="value" key={title as string}>
                      <ValueIcon size={21} />
                      <span>
                        <b>{title as string}</b>
                        <small>{text as string}</small>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="about-visual">
              <img
                src="https://images.unsplash.com/photo-1542315192-1f61a1792f33?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
                alt="Espace de travail de développement avec plusieurs écrans"
              />
              <div className="about-overlay">
                <div>
                  <span className="status-dot" /> APPROCHE SUR MESURE
                </div>
                <b>
                  Concevoir avec précision.
                  <br />
                  Développer avec intention.
                </b>
              </div>
              <div className="code-float">
                <Code2 size={17} /> clean_code.ts
              </div>
            </div>
          </div>
        </section>
  )
}

export default About;