import DashboardVisual from "@/Component/DashboardVisual";
import { ArrowRight, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero" id="accueil">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span /> EXPERTISE DIGITALE · MADAGASCAR
          </div>
          <h1>
            Transformons vos idées en <span>solutions digitales.</span>
          </h1>
          <p>
            Nous concevons et développons des applications web modernes, performantes et sur
            mesure pour accompagner votre réussite.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Discuter de mon projet <ArrowRight size={18} />
            </a>
            <a className="button button-ghost" href="#realisations">
              Découvrir nos réalisations
            </a>
          </div>
          <div className="trust-line">
            <ShieldCheck size={18} /> Des solutions pensées pour vos besoins.
          </div>
        </div>
        <DashboardVisual />
      </div>
      <a className="scroll-cue" href="#services" aria-label="Découvrir la suite">
        <span>Explorer</span>
        <i />
      </a>
    </section>
  )
}
export default Hero;