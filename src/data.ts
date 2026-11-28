import { Blocks, Box, Code2, Database, Globe2, Layers3, MessageCircle, MonitorSmartphone, PackageCheck, ShoppingBag, Sparkles, Wrench } from "lucide-react";
export const navItems = [
  ["Accueil", "accueil"],
  ["Services", "services"],
  ["À propos", "a-propos"],
  ["Réalisations", "realisations"],
  ["Technologies", "technologies"],
  ["Contact", "contact"],
];
export  const services = [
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

export const advantages = [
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

export const technologies = [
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

export const projects = [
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

export const process = [
  ["01", "Écoute & Analyse", "Comprendre vos besoins, votre contexte et vos objectifs."],
  ["02", "Conception", "Définir l’architecture, l’interface et les fonctionnalités."],
  ["03", "Développement", "Construire, intégrer et tester votre solution avec soin."],
  ["04", "Livraison", "Déployer la solution et vous accompagner dans sa prise en main."],
];