// Données de cours : les phrases les plus importantes pour un voyage en pays hispanophone
// Organisées par situation de voyage, niveau progressif A1 → B2

export const courses = [
  {
    id: "A1",
    title: "A1 · Indispensables",
    color: "#4ade80",
    units: [
      {
        id: "A1-u1",
        title: "Se présenter & politesse",
        icon: "👋",
        words: [
          { es: "hola", fr: "bonjour" },
          { es: "buenos días", fr: "bonjour (matin)" },
          { es: "buenas tardes", fr: "bonjour (après-midi)" },
          { es: "buenas noches", fr: "bonsoir" },
          { es: "gracias", fr: "merci" },
          { es: "de nada", fr: "de rien" },
          { es: "por favor", fr: "s'il vous plaît" },
          { es: "sí / no", fr: "oui / non" },
          { es: "perdón", fr: "pardon / excusez-moi" },
        ],
        phrases: [
          { es: "¿Cómo se dice « ... » en español?", fr: "Comment dit-on « ... » en espagnol ?" },
          { es: "No hablo español muy bien.", fr: "Je ne parle pas très bien l'espagnol." },
          { es: "¿Habla inglés?", fr: "Parlez-vous anglais ?" },
          { es: "No entiendo.", fr: "Je ne comprends pas." },
          { es: "¿Puede repetir, por favor?", fr: "Pouvez-vous répéter, s'il vous plaît ?" },
          { es: "Poco a poco, por favor.", fr: "Lentement, s'il vous plaît." },
        ],
        quiz: [
          { q: "« Perdón » signifie :", options: ["merci", "pardon", "au revoir"], a: 1 },
          { q: "Pour demander « comment dit-on... » :", options: ["¿Habla inglés?", "¿Cómo se dice...?", "No entiendo."], a: 1 },
          { q: "« No entiendo » = ?", options: ["Je comprends", "Je ne comprends pas", "Au revoir"], a: 1 },
        ],
      },
      {
        id: "A1-u2",
        title: "Nombres & argent",
        icon: "💶",
        words: [
          { es: "uno, dos, tres", fr: "un, deux, trois" },
          { es: "cuatro, cinco, seis", fr: "quatre, cinq, six" },
          { es: "siete, ocho, nueve", fr: "sept, huit, neuf" },
          { es: "diez", fr: "dix" },
          { es: "cien", fr: "cent" },
          { es: "mil", fr: "mille" },
          { es: "el euro / el peso", fr: "l'euro / le peso" },
        ],
        phrases: [
          { es: "¿Cuánto cuesta?", fr: "Combien ça coûte ?" },
          { es: "¿Cuánto cuesta esto?", fr: "Combien ça coûte, ceci ?" },
          { es: "Es muy caro.", fr: "C'est trop cher." },
          { es: "¿Aceptan tarjeta?", fr: "Vous acceptez la carte bancaire ?" },
          { es: "La cuenta, por favor.", fr: "L'addition, s'il vous plaît." },
        ],
        quiz: [
          { q: "« ¿Cuánto cuesta? » = ?", options: ["Où est-ce ?", "Combien ça coûte ?", "Où habitez-vous ?"], a: 1 },
          { q: "« Es muy caro » signifie :", options: ["C'est très bon", "C'est trop cher", "C'est petit"], a: 1 },
        ],
      },
    ],
  },
  {
    id: "A2",
    title: "A2 · Se déplacer",
    color: "#38bdf8",
    units: [
      {
        id: "A2-u1",
        title: "Demander son chemin",
        icon: "🧭",
        words: [
          { es: "izquierda", fr: "gauche" },
          { es: "derecha", fr: "droite" },
          { es: "recto", fr: "tout droit" },
          { es: "cerca", fr: "près / à proximité" },
          { es: "lejo", fr: "loin" },
          { es: "la esquina", fr: "le coin" },
          { es: "la calle", fr: "la rue" },
        ],
        phrases: [
          { es: "¿Dónde está el baño?", fr: "Où sont les toilettes ?" },
          { es: "¿Dónde está la estación?", fr: "Où est la gare ?" },
          { es: "¿Está lejos de aquí?", fr: "Est-ce loin d'ici ?" },
          { es: "Tome esta calle y luego a la izquierda.", fr: "Prenez cette rue puis à gauche." },
          { es: "¿Dónde está un hospital?", fr: "Où se trouve un hôpital ?" },
        ],
        quiz: [
          { q: "« Toma a la izquierda » = ?", options: ["À gauche", "À droite", "Tout droit"], a: 0 },
          { q: "« ¿Dónde está el baño? » = ?", options: ["Où est la gare ?", "Où sont les toilettes ?", "Où habitez-vous ?"], a: 1 },
        ],
      },
      {
        id: "A2-u2",
        title: "Transport & taxi",
        icon: "🚕",
        words: [
          { es: "el taxi", fr: "le taxi" },
          { es: "la parada", fr: "l'arrêt / l'arrêt de bus" },
          { es: "el billete", fr: "le billet" },
          { es: "la maleta", fr: "la valise" },
          { es: "ir", fr: "aller" },
        ],
        phrases: [
          { es: "¿Dónde están los taxis?", fr: "Où sont les taxis ?" },
          { es: "¿Cuánto cuesta hasta el centro?", fr: "Combien ça coûte jusqu'au centre ?" },
          { es: "Por favor, llámeme un taxi.", fr: "Appelez-moi un taxi, s'il vous plaît." },
          { es: "Quiero ir al aeropuerto, por favor.", fr: "Je veux aller à l'aéroport, s'il vous plaît." },
        ],
        quiz: [
          { q: "« Quiero ir al aeropuerto » = ?", options: ["Je veux aller à l'aéroport", "J'habite à l'aéroport", "Je déteste l'aéroport"], a: 0 },
          { q: "« ¿Cuánto cuesta hasta el centro? » = ?", options: ["Combien coûte le billet ?", "Combien ça coûte jusqu'au centre ?", "Où est le centre ?"], a: 1 },
        ],
      },
    ],
  },
  {
    id: "B1",
    title: "B1 · Sur place",
    color: "#fbbf24",
    units: [
      {
        id: "B1-u1",
        title: "Hôtel & logement",
        icon: "🏨",
        words: [
          { es: "la habitación", fr: "la chambre" },
          { es: "la llave", fr: "la clé" },
          { es: "reservar", fr: "réserver" },
          { es: "desayuno", fr: "petit-déjeuner" },
          { es: "la factura", fr: "la facture" },
        ],
        phrases: [
          { es: "Tengo una reserva a nombre de...", fr: "J'ai une réservation au nom de..." },
          { es: "¿A qué hora es el desayuno?", fr: "À quelle heure est le petit-déjeuner ?" },
          { es: "¿A qué hora es el check-out?", fr: "À quelle heure est le départ (check-out) ?" },
          { es: "No funciona el aire acondicionado.", fr: "La climatisation ne fonctionne pas." },
          { es: "¿Puedo hacer la maleta aquí?", fr: "Puis-je faire ma valise ici ?" },
        ],
        quiz: [
          { q: "« Tengo una reserva a nombre de... » = ?", options: ["Je perds ma valise", "J'ai une réservation au nom de...", "Je veux un taxi"], a: 1 },
          { q: "« ¿A qué hora es el desayuno? » = ?", options: ["Où est le petit-déj ?", "À quelle heure est le petit-déjeuner ?", "Combien coûte le petit-déj ?"], a: 1 },
        ],
      },
      {
        id: "B1-u2",
        title: "Restaurant",
        icon: "🍽",
        words: [
          { es: "el menú", fr: "le menu" },
          { es: "la carta", fr: "la carte (des plats)" },
          { es: "el pan", fr: "le pain" },
          { es: "la cuenta", fr: "l'addition" },
          { es: "alergeno", fr: "allergène" },
        ],
        phrases: [
          { es: "¿Puede recomendarme algo?", fr: "Pouvez-vous me recommander quelque chose ?" },
          { es: "Soy alérgico a...", fr: "Je suis allergique à..." },
          { es: "Soy vegetariano.", fr: "Je suis végétarien." },
          { es: "¿Está fresco el pescado?", fr: "Le poisson est-il frais ?" },
          { es: "La comida está muy buena, gracias.", fr: "Le repas est très bon, merci." },
        ],
        quiz: [
          { q: "« Soy alérgico a... » = ?", options: ["J'adore...", "Je suis allergique à...", "Je bois..."], a: 1 },
          { q: "« ¿Puede recomendarme algo? » = ?", options: ["Où est la sortie ?", "Pouvez-vous me recommander quelque chose ?", "L'addition s'il vous plaît"], a: 1 },
        ],
      },
    ],
  },
  {
    id: "B2",
    title: "B2 · Impondérables",
    color: "#f87171",
    units: [
      {
        id: "B2-u1",
        title: "Urgence & santé",
        icon: "🚑",
        words: [
          { es: "ayuda", fr: "au secours / aide" },
          { es: "el doctor", fr: "le médecin" },
          { es: "la farmacia", fr: "la pharmacie" },
          { es: "la herida", fr: "la plaie / blessure" },
          { es: "la fiebre", fr: "la fièvre" },
        ],
        phrases: [
          { es: "¡Ayuda! Llámen a la policía.", fr: "Au secours ! Appelez la police." },
          { es: "Me siento enfermo.", fr: "Je me sens malade." },
          { es: "Necesito ver a un médico.", fr: "J'ai besoin de voir un médecin." },
          { es: "Perdí mi pasaporte.", fr: "J'ai perdu mon passeport." },
          { es: "¿Dónde está la farmacia más cercana?", fr: "Où est la pharmacie la plus proche ?" },
        ],
        quiz: [
          { q: "« ¡Ayuda! Llámen a la policía » = ?", options: ["Au secours, appelez la police", "Merci de votre aide", "Où est la police ?"], a: 0 },
          { q: "« Perdí mi pasaporte » = ?", options: ["J'ai trouvé mon passeport", "J'ai perdu mon passeport", "J'ai mon passeport"], a: 1 },
        ],
      },
      {
        id: "B2-u2",
        title: "Situation difficile & négociation",
        icon: "⚖",
        words: [
          { es: "la queja", fr: "la plainte" },
          { es: "el fraude", fr: "la arnaque / la fraude" },
          { es: "negociar", fr: "négocier" },
          { es: "la aduana", fr: "la douane" },
        ],
        phrases: [
          { es: "Creo que me han estafado.", fr: "Je crois qu'on m'a arnaqué." },
          { es: "Quisiera presentar una queja.", fr: "Je voudrais porter plainte." },
          { es: "¿Puedo ver su identificación?", fr: "Puis-je voir votre pièce d'identité ?" },
          { es: "¿Cuál es el precio final, todo incluido?", fr: "Quel est le prix final, tout compris ?" },
        ],
        quiz: [
          { q: "« Creo que me han estafado » = ?", options: ["J'ai fait une bonne affaire", "Je crois qu'on m'a arnaqué", "Je suis satisfait"], a: 1 },
          { q: "« ¿Cuál es el precio final, todo incluido? » = ?", options: ["Quel est le prix, sans les extras ?", "Quel est le prix final, tout compris ?", "C'est trop cher"], a: 1 },
        ],
      },
    ],
  },
];

export default courses;
