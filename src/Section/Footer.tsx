import Logo from "@/Component/Logo"
import { navItems } from "@/data"
import { ArrowRight } from "lucide-react"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Créons ensemble des solutions digitales qui font la différence.</p>
        </div>
        <div>
          <h3>Navigation</h3>
          {navItems.slice(0, 5).map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h3>Services</h3>
          {[
            "Applications Web",
            "Développement Full Stack",
            "Sites Web",
            "Solutions de Gestion",
          ].map((item) => (
            <a href="#services" key={item}>
              {item}
            </a>
          ))}
        </div>
        <div className="footer-cta">
          <h3>Votre idée mérite d’exister.</h3>
          <p>Discutons de la meilleure façon de la concrétiser.</p>
          <a className="button button-small" href="#contact">
            Démarrer un projet <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 TIEKO INFORMATIQUE. Tous droits réservés.</span>
        <div>
          <a href="#">Mentions légales</a>
          <a href="#">Confidentialité</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;