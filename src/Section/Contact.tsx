import ContactForm from "@/Component/ContactForm"
import { AtSign, Camera, GitBranch, Mail, MapPin, Phone, Users } from "lucide-react"

const Contact = () => {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-glow" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">Un projet en tête ?</span>
          <h2>
            Parlons de votre
            <br />
            <span>prochain projet.</span>
          </h2>
          <p>Vous avez une idée, un besoin ou un projet à concrétiser ? Échangeons ensemble.</p>
          <div className="contact-list">
            <a href="mailto:contact@exemple.com">
              <Mail size={19} />
              <span>
                <small>E-mail</small>tiekoiformatique@gmail.com
              </span>
            </a>
            <a href="tel:+261348516669">
              <Phone size={19} />
              <span>
                <small>Téléphone / WhatsApp</small>+261348516669
              </span>
            </a>
            <div>
              <MapPin size={19} />
              <span>
                <small>Localisation</small>Madagascar
              </span>
            </div>
          </div>
          <div className="social-row">
            <a href="#" aria-label="LinkedIn">
              <Users size={18} />
            </a>
            <a href="#" aria-label="Facebook">
              <AtSign size={18} />
            </a>
            <a href="#" aria-label="Instagram">
              <Camera size={18} />
            </a>
            <a href="#" aria-label="GitHub">
              <GitBranch size={18} />
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
export default Contact;