export type Testimonial = {
  name: string;
  role: string;
  content: string;
};

/**
 * Source unique des témoignages : alimente la section visible (Testimonials)
 * et le balisage schema.org Review de la page d'accueil, pour que les moteurs
 * et les assistants IA voient les mêmes éléments de réassurance que le visiteur.
 *
 * Aucune note étoilée n'est renseignée : les clients n'en ont pas donné, et
 * inventer un `reviewRating` serait un faux signal.
 */
export const testimonials: Testimonial[] = [
  {
    name: "L’homme imparfait",
    role: "Client",
    content: "Le service est efficace et à l’écoute des attentes du client",
  },
  {
    name: "Longin",
    role: "Entrepreneur",
    content: "Le travail a été fluide, clair et adapté à nos besoins.",
  },
  {
    name: "RunRobe",
    role: "TPE/PME",
    content:
      "Notre présence en ligne a gagné en cohérence et en visibilité grâce à cet accompagnement.",
  },
  {
    name: "Manitra",
    role: "Étudiante",
    content:
      "L’efficacité du travail fourni est satisfaisante, avec une vraie attention aux détails et aux retours.",
  },
];
