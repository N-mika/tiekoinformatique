import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  AtSign,
  Blocks,
  Box,
  Camera,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  PackageCheck,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const navItems = [
  ["Accueil", "accueil"],
  ["Services", "services"],
  ["À propos", "a-propos"],
  ["Réalisations", "realisations"],
  ["Technologies", "technologies"],
  ["Contact", "contact"],
];

const services = [
  {
    icon: MonitorSmartphone,
    title: "Applications Web sur mesure",
    description:
      "Des applications conçues autour de vos processus, de vos utilisateurs et de vos objectifs métier.",
  },
  {
    icon: Layers3,
    title: "Développement Full Stack",
    description:
      "Des expériences complètes, du frontend intuitif à une architecture backend robuste.",
  },
  {
    icon: Globe2,
    title: "Sites Web Professionnels",
    description:
      "Des sites rapides, responsives et optimisés pour valoriser durablement votre activité.",
  },
  {
    icon: Database,
    title: "Applications de Gestion",
    description:
      "Des outils clairs pour piloter clients, stocks, commandes, équipes et opérations.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "Des boutiques en ligne fluides et des parcours d’achat adaptés à votre marque.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Optimisation",
    description: "Performance, sécurité et fiabilité renforcées pour vos solutions existantes.",
  },
];

const advantages = [
  {
    icon: Sparkles,
    title: "Solutions personnalisées",
    text: "Chaque projet est pensé autour de vos usages, de vos contraintes et de vos objectifs.",
  },
  {
    icon: Code2,
    title: "Technologies modernes",
    text: "Nous sélectionnons des outils fiables, performants et adaptés à votre projet.",
  },
  {
    icon: MonitorSmartphone,
    title: "Design responsive",
    text: "Des interfaces soignées sur ordinateur, tablette et smartphone.",
  },
  {
    icon: MessageCircle,
    title: "Accompagnement",
    text: "Une communication claire et un suivi attentif à chaque étape.",
  },
];

const technologies = [
  { mark: "⚛", name: "React.js", tone: "#61dafb" },
  { mark: "V", name: "Vue.js", tone: "#42b883" },
  { mark: "JS", name: "Node.js", tone: "#68a063" },
  { mark: "EX", name: "Express.js", tone: "#f5f7fa" },
  { mark: "TS", name: "TypeScript", tone: "#3178c6" },
  { mark: "JS", name: "JavaScript", tone: "#f7df1e" },
  { mark: "M", name: "MongoDB", tone: "#47a248" },
  { mark: "≈", name: "Tailwind CSS", tone: "#38bdf8" },
  { mark: "◇", name: "Git", tone: "#f05032" },
];

const projects = [
  {
    index: "01",
    title: "Transport Maritime",
    description: "Une application de gestion dédiée au transport maritime.",
    tags: ["Application web", "Gestion"],
    url: "https://transportmaritime.vercel.app/",
    icon: PackageCheck,
    className: "project-teal",
  },
  {
    index: "02",
    title: "AESNA",
    description: "Un site web pour une association de solidarité étudiante.",
    tags: ["Site web", "Association"],
    url: "https://aesnafianar.vercel.app/",
    icon: Globe2,
    className: "project-blue",
  },
  {
    index: "03",
    title: "Portfolio professionnel",
    description: "Un portfolio personnel à l’identité visuelle soignée.",
    tags: ["Portfolio", "Responsive"],
    url: "https://nandrasanamichael.vercel.app/",
    icon: Box,
    className: "project-violet",
  },
  {
    index: "04",
    title: "Recherche Opérationnelle",
    description: "Une application web dédiée à la recherche opérationnelle.",
    tags: ["Application web", "Outils"],
    url: "https://rechercheoperationnel.vercel.app/",
    icon: Blocks,
    className: "project-amber",
  },
];

const process = [
  ["01", "Écoute & Analyse", "Comprendre vos besoins, votre contexte et vos objectifs."],
  ["02", "Conception", "Définir l’architecture, l’interface et les fonctionnalités."],
  ["03", "Développement", "Construire, intégrer et tester votre solution avec soin."],
  ["04", "Livraison", "Déployer la solution et vous accompagner dans sa prise en main."],
];

function Logo() {
  return (
    <a className="logo" href="#accueil" aria-label="TIEKO INFORMATIQUE — Accueil">
      <span className="logo-mark">
        <span>T</span>
      </span>
      <span className="logo-text">
        TIEKO <b>INFORMATIQUE</b>
      </span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Navigation principale">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-small nav-cta" href="#contact">
          Parlons de votre projet <ArrowRight size={16} />
        </a>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}>
        {navItems.map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
            {label} <ChevronRight size={16} />
          </a>
        ))}
        <a className="button" href="#contact" onClick={() => setOpen(false)}>
          Parlons de votre projet
        </a>
      </div>
    </header>
  );
}

function DashboardVisual() {
  return (
    <div className="hero-visual" aria-label="Aperçu conceptuel d'une application SaaS responsive">
      <div className="tech-chip chip-react">React</div>
      <div className="tech-chip chip-vue">Vue</div>
      <div className="tech-chip chip-node">Node</div>
      <div className="laptop">
        <div className="laptop-screen">
          <div className="dashboard">
            <aside className="dash-side">
              <span className="dash-logo">T</span>
              {[0, 1, 2, 3, 4].map((item) => (
                <i key={item} className={item === 0 ? "active" : ""} />
              ))}
            </aside>
            <div className="dash-main">
              <div className="dash-top">
                <span>Vue d’ensemble</span>
                <div className="dash-avatar" />
              </div>
              <div className="dash-stats">
                <div>
                  <small>PROJETS ACTIFS</small>
                  <b>12</b>
                  <em>+ 18%</em>
                </div>
                <div>
                  <small>PERFORMANCE</small>
                  <b>98%</b>
                  <em>Optimale</em>
                </div>
                <div>
                  <small>ÉQUIPE</small>
                  <b>08</b>
                  <em>En ligne</em>
                </div>
              </div>
              <div className="dash-content">
                <div className="chart-card">
                  <div className="chart-head">
                    <span>Progression</span>
                    <small>6 derniers mois</small>
                  </div>
                  <div className="chart">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <svg viewBox="0 0 320 110" preserveAspectRatio="none">
                      <path d="M0 95 C35 84,45 85,70 70 S105 72,130 45 S165 62,195 32 S230 48,260 22 S295 28,320 5" />
                    </svg>
                  </div>
                </div>
                <div className="activity-card">
                  <span>Activité récente</span>
                  {[0, 1, 2].map((item) => (
                    <i key={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-app">
          <div className="phone-head">
            <span>Bonjour</span>
            <i />
          </div>
          <div className="phone-card">
            <small>Performance</small>
            <b>98,4%</b>
            <span>+ 12,8%</span>
          </div>
          <div className="phone-label">Vos projets</div>
          {[
            ["Site e-commerce", "82%"],
            ["Application web", "64%"],
          ].map(([name, value]) => (
            <div className="phone-row" key={name}>
              <i />
              <span>
                {name}
                <small>{value} complété</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`section-heading ${align === "left" ? "section-heading-left" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ContactForm() {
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

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".section-heading, .service-card, .about-copy, .about-visual, .advantages-grid article, .tech-item, .project-card, .process-item, .contact-copy, .contact-form",
    );
    elements.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px" },
    );
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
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

        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeader
              eyebrow="Notre expertise"
              title="Nos solutions digitales"
              description="Des solutions technologiques adaptées à vos ambitions."
            />
            <div className="services-grid">
              {services.map(({ icon: Icon, title, description }, index) => (
                <article className="service-card" key={title}>
                  <span className="card-index">0{index + 1}</span>
                  <div className="service-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact">
                    En savoir plus <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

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
      </main>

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
    </div>
  );
}
