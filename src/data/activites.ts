
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    lieu: "FSA Ouarzazate",
    description: "Atelier pratique de découverte d'Expo et React Native.",
    capacite: 12,
    inscrits: 9,
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    lieu: "Salle informatique",
    description: "Découverte de Git et des commandes essentielles pour gérer un projet.",
    capacite: 18,
    inscrits: 18,
  },
  {
    id: "a3",
    titre: "Conférence IA",
    categorie: "conference",
    lieu: "Amphithéâtre",
    description: "Présentation des applications et des enjeux de l'intelligence artificielle.",
    capacite: 60,
    inscrits: 45,
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    lieu: "Laboratoire informatique",
    description: "Visite et découverte des équipements du laboratoire.",
    capacite: 15,
    inscrits: 12,
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    lieu: "FSA Ouarzazate",
    description: "Atelier de conception d'interfaces et d'expérience utilisateur mobile.",
    capacite: 20,
    inscrits: 11,
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    lieu: "FSA Ouarzazate",
    description: "Rencontre avec des entreprises et découverte des possibilités de stage.",
    capacite: 80,
    inscrits: 70,
  },
];

// Calculate the remaining places for one activity.
export function placesRestantes(activite: Activite): number {
  return activite.capacite - activite.inscrits;
}
