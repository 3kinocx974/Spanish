// Données de cours pour apprendre l'espagnol rapidement
// Structure : niveaux A1 → B2, chaque niveau a des unités avec vocabulaire + phrases

export const courses = [
  {
    id: "A1",
    title: "A1 · Débutant",
    color: "#4ade80",
    units: [
      {
        id: "A1-u1",
        title: "Salutations",
        icon: "👋",
        words: [
          { es: "hola", fr: "bonjour" },
          { es: "adiós", fr: "au revoir" },
          { es: "buenos días", fr: "bonjour (matin)" },
          { es: "buenas tardes", fr: "bonjour (après-midi)" },
          { es: "buenas noches", fr: "bonsoir / bonne nuit" },
          { es: "por favor", fr: "s'il vous plaît" },
          { es: "gracias", fr: "merci" },
          { es: "de nada", fr: "de rien" },
        ],
        phrases: [
          { es: "¿Cómo te llamas?", fr: "Comment t'appelles-tu ?" },
          { es: "Me llamo...", fr: "Je m'appelle..." },
          { es: "¿Cómo estás?", fr: "Comment vas-tu ?" },
          { es: "Estoy bien, gracias.", fr: "Je vais bien, merci." },
        ],
        quiz: [
          { q: "Comment dit-on « bonjour » le matin ?", options: ["buenas noches", "buenos días", "por favor"], a: 1 },
          { q: "« ¿Cómo te llamas? » signifie :", options: ["Où habites-tu ?", "Comment t'appelles-tu ?", "Comment vas-tu ?"], a: 1 },
        ],
      },
      {
        id: "A1-u2",
        title: "Nombres 1 à 20",
        icon: "🔢",
        words: [
          { es: "uno", fr: "un" },
          { es: "dos", fr: "deux" },
          { es: "tres", fr: "trois" },
          { es: "cuatro", fr: "quatre" },
          { es: "cinco", fr: "cinq" },
          { es: "diez", fr: "dix" },
          { es: "quince", fr: "quinze" },
          { es: "veinte", fr: "vingt" },
        ],
        phrases: [
          { es: "Tengo veinte años.", fr: "J'ai vingt ans." },
          { es: "¿Cuánto cuesta?", fr: "Combien ça coûte ?" },
        ],
        quiz: [
          { q: "« Cinco » = ? (français)", options: ["cinq", "cinquante", "quinze"], a: 0 },
          { q: "« Veinte » = ? (français)", options: ["vingt", "deux", "douze"], a: 0 },
        ],
      },
    ],
  },
  {
    id: "A2",
    title: "A2 · Élémentaire",
    color: "#38bdf8",
    units: [
      {
        id: "A2-u1",
        title: "L'alimentation",
        icon: "🍽",
        words: [
          { es: "el pan", fr: "le pain" },
          { es: "la leche", fr: "le lait" },
          { es: "el agua", fr: "l'eau" },
          { es: "la carne", fr: "la viande" },
          { es: "la fruta", fr: "le fruit" },
          { es: "el restaurante", fr: "le restaurant" },
        ],
        phrases: [
          { es: "Me gustaría un café, por favor.", fr: "J'aimerais un café, s'il vous plaît." },
          { es: "La cuenta, por favor.", fr: "L'addition, s'il vous plaît." },
        ],
        quiz: [
          { q: "« La cuenta » dans un restaurant signifie :", options: ["le menu", "l'addition", "la cuisine"], a: 1 },
          { q: "« La leche » = ? (français)", options: ["la miche", "le lait", "le miel"], a: 1 },
        ],
      },
      {
        id: "A2-u2",
        title: "Les couleurs",
        icon: "🎨",
        words: [
          { es: "rojo", fr: "rouge" },
          { es: "azul", fr: "bleu" },
          { es: "verde", fr: "vert" },
          { es: "amarillo", fr: "jaune" },
          { es: "negro", fr: "noir" },
          { es: "blanco", fr: "blanc" },
        ],
        phrases: [
          { es: "Me gusta el coche rojo.", fr: "J'aime la voiture rouge." },
        ],
        quiz: [
          { q: "« Azul » = ? (français)", options: ["vert", "bleu", "jaune"], a: 1 },
          { q: "« Verde » = ? (français)", options: ["vert", "violet", "or"], a: 0 },
        ],
      },
    ],
  },
  {
    id: "B1",
    title: "B1 · Intermédiaire",
    color: "#fbbf24",
    units: [
      {
        id: "B1-u1",
        title: "Parler de soi",
        icon: "🗣",
        words: [
          { es: "trabajar", fr: "travailler" },
          { es: "vivir", fr: "habiter / vivre" },
          { es: "estudiar", fr: "étudier" },
          { es: "gustar", fr: "aimer" },
          { es: "necesitar", fr: "avoir besoin" },
        ],
        phrases: [
          { es: "Trabajo como ingeniero en Madrid.", fr: "Je travaille comme ingénieur à Madrid." },
          { es: "Me gusta leer y viajar.", fr: "J'aime lire et voyager." },
        ],
        quiz: [
          { q: "« Necesitar » = ? (français)", options: ["nécessiter", "comprendre", "oublier"], a: 0 },
          { q: "« Vivir » = ? (français)", options: ["voyager", "habiter", "manger"], a: 1 },
        ],
      },
      {
        id: "B1-u2",
        title: "Les voyages",
        icon: "✈",
        words: [
          { es: "el aeropuerto", fr: "l'aéroport" },
          { es: "el billete", fr: "le billet" },
          { es: "el pasaporte", fr: "le passeport" },
          { es: "la maleta", fr: "la valise" },
          { es: "reservar", fr: "réserver" },
        ],
        phrases: [
          { es: "Quisiera reservar dos billetes, por favor.", fr: "Je voudrais réserver deux billets, s'il vous plaît." },
        ],
        quiz: [
          { q: "« El billete » = ? (français)", options: ["la valise", "le billet", "le bagage"], a: 1 },
        ],
      },
    ],
  },
  {
    id: "B2",
    title: "B2 · Avancé",
    color: "#f87171",
    units: [
      {
        id: "B2-u1",
        title: "Le conditionnel",
        icon: "🎯",
        words: [
          { es: "haría", fr: "je ferais (cond.)" },
          { es: "diría", fr: "je dirais (cond.)" },
          { es: "podría", fr: "je pourrais (cond.)" },
          { es: "debería", fr: "je devrais (cond.)" },
        ],
        phrases: [
          { es: "¿Qué harías si tuvieras un millón?", fr: "Que ferais-tu si tu avais un million ?" },
        ],
        quiz: [
          { q: "« Debería » = ? (français)", options: ["j'aurais dû", "je devrais", "je devais"], a: 1 },
        ],
      },
      {
        id: "B2-u2",
        title: "Opinions & arguments",
        icon: "💬",
        words: [
          { es: "opinar", fr: "avoir un avis" },
          { es: "argumentar", fr: "argumenter" },
          { es: "por lo tanto", fr: "par conséquent" },
          { es: "en cambio", fr: "en revanche" },
          { es: "además", fr: "en outre" },
        ],
        phrases: [
          { es: "En cambio, me parece que no es tan simple.", fr: "En revanche, il me semble que ce n'est pas si simple." },
        ],
        quiz: [
          { q: "« Por lo tanto » = ? (français)", options: ["en revanche", "par conséquent", "néanmoins"], a: 1 },
        ],
      },
    ],
  },
];

export default courses;
