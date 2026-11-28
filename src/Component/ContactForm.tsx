import { services } from "@/data";
import { CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";

const ContactForm = ()=> {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      console.log(form);
      return;
    }
    setSubmitted(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          <span>Nom complet</span>
          <input name="name" type="text" placeholder="Votre nom" required minLength={2} />
        </label>
        <label>
          <span>Adresse e-mail</span>
          <input name="email" type="email" placeholder="nom@entreprise.com" required />
        </label>
      </div>
      <label>
        <span>Sujet du projet</span>
        <input
          name="subject"
          type="text"
          placeholder="Ex. Création d’une application de gestion"
          required
          minLength={5}
        />
      </label>
      <div className="field-grid">
        <label>
          <span>Type de service</span>
          <select name="service" defaultValue="" required>
            <option value="" disabled>
              Sélectionnez un service
            </option>
            {services.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Budget estimatif</span>
          <select name="budget" defaultValue="" required>
            <option value="" disabled>
              Sélectionnez une fourchette
            </option>
            <option>À définir ensemble</option>
            <option>Moins de 2 000 000 Ar</option>
            <option>2 000 000 – 5 000 000 Ar</option>
            <option>Plus de 5 000 000 Ar</option>
          </select>
        </label>
      </div>
      <label>
        <span>Description du projet</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Parlez-nous de votre besoin, de vos objectifs et de vos délais..."
          required
          minLength={20}
        />
      </label>
      {submitted && (
        <div className="form-notice" role="status">
          <CheckCircle2 size={20} />
          <span>
            Votre demande est prête. L’envoi n’est pas encore activé : utilisez nos coordonnées
            directes ou configurez une adresse de réception.
          </span>
        </div>
      )}
      <button className="button button-submit" type="submit">
        Envoyer ma demande <Send size={17} />
      </button>
      <small className="form-note">
        Les champs marqués sont obligatoires. Aucune donnée n’est envoyée sans service de réception
        configuré.
      </small>
    </form>
  );
}
export default ContactForm;