
import { services } from "@/data";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { FormEvent, useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xeakjdbw";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors?.map((item: { message: string }) => item.message).join(", ") ||
          "Une erreur est survenue lors de l'envoi."
        );
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer votre demande. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          <span>Nom complet</span>
          <input
            name="name"
            type="text"
            placeholder="Votre nom"
            required
            minLength={2}
          />
        </label>

        <label>
          <span>Adresse e-mail</span>
          <input
            name="email"
            type="email"
            placeholder="nom@entreprise.com"
            required
          />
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
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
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
            Votre demande a été envoyée avec succès !
            Nous vous contacterons prochainement.
          </span>
        </div>
      )}

      {error && (
        <div className="form-notice form-error" role="alert">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <button
        className="button button-submit"
        type="submit"
        disabled={loading}
      >
        {loading ? "Envoi en cours..." : "Envoyer ma demande"}
        <Send size={17} />
      </button>

      <small className="form-note">
        Tous les champs sont obligatoires. Vos informations seront
        utilisées uniquement pour traiter votre demande.
      </small>
    </form>
  );
};

export default ContactForm;
