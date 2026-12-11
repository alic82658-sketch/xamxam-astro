// Données de l'Atelier xamxam (prototype).
// Chaque tâche correspond à une recherche réelle relevée dans Google Trends (déc. 2026).

export const domaines = [
  { id: 'etudes', num: '01', label: 'Études', note: 'Mémoire, révisions, exposés, candidatures' },
  { id: 'travail', num: '02', label: 'Travail', note: 'Emails, devis, posts, présentations' },
  { id: 'creation', num: '03', label: 'Création', note: 'Images et vidéos avec des outils gratuits' },
  { id: 'pratique', num: '04', label: 'Pratique', note: 'Accès, langue, paiement, formation' },
];

export const taches = [
  { slug: 'rediger-memoire-avec-chatgpt', domaine: 'etudes', titre: 'Rédiger son mémoire avec l’IA', court: 'Mémoire', live: true },
  { slug: 'reviser-un-cours', domaine: 'etudes', titre: 'Réviser un cours', court: 'Révisions', live: false },
  { slug: 'preparer-un-expose', domaine: 'etudes', titre: 'Préparer un exposé', court: 'Exposé', live: false },
  { slug: 'cv-et-lettre-de-motivation', domaine: 'etudes', titre: 'Faire son CV et sa lettre', court: 'CV et lettre', live: false },
  { slug: 'ecrire-email-professionnel', domaine: 'travail', titre: 'Écrire un email professionnel', court: 'Email pro', live: true },
  { slug: 'faire-un-devis', domaine: 'travail', titre: 'Faire un devis clair', court: 'Devis', live: false },
  { slug: 'rediger-un-post', domaine: 'travail', titre: 'Rédiger un post', court: 'Post', live: false },
  { slug: 'faire-une-presentation', domaine: 'travail', titre: 'Faire une présentation', court: 'Présentation', live: false },
  { slug: 'creer-une-image', domaine: 'creation', titre: 'Créer une image', court: 'Image', live: false },
  { slug: 'faire-une-video-gratuite', domaine: 'creation', titre: 'Faire une vidéo gratuitement', court: 'Vidéo', live: false },
  { slug: 'chatgpt-en-francais-gratuit', domaine: 'pratique', titre: 'Utiliser ChatGPT en français, gratuitement', court: 'ChatGPT gratuit', live: false },
  { slug: 'payer-un-abonnement-ia-en-fcfa', domaine: 'pratique', titre: 'Payer un abonnement IA en FCFA', court: 'Payer en FCFA', live: false },
];

// Modèles utilisés par le générateur de consignes (tout se fait dans le navigateur).
export const modeles = {
  memoire: {
    label: 'Avancer sur mon mémoire',
    champs: ['sujet', 'filiere'],
    role: 'Tu es un directeur de mémoire exigeant et bienveillant.',
    tache: 'Aide-moi à construire le plan détaillé de mon mémoire sur le sujet suivant : {sujet}. Je suis en {filiere}.',
    regles: [
      'Propose une problématique claire et deux ou trois hypothèses.',
      'Donne un plan en parties et sous-parties, avec une phrase qui dit ce que chaque partie démontre.',
      'Indique quels types de sources chercher pour chaque partie, sans inventer de références précises.',
      'Pose-moi les questions qui manquent avant d’aller plus loin.',
    ],
  },
  revision: {
    label: 'Réviser un cours',
    champs: ['sujet', 'filiere'],
    role: 'Tu es un répétiteur patient.',
    tache: 'Je révise le cours suivant : {sujet}, niveau {filiere}.',
    regles: [
      'Résume le cours en dix points essentiels, avec des mots simples.',
      'Pose-moi ensuite une question à la fois et attends ma réponse avant de corriger.',
      'Quand je me trompe, explique pourquoi avec un exemple.',
    ],
  },
  email: {
    label: 'Écrire un email professionnel',
    champs: ['destinataire', 'objet'],
    role: 'Tu es un assistant de rédaction professionnelle.',
    tache: 'Rédige un email à {destinataire} pour {objet}.',
    regles: [
      'Ton courtois et direct, phrases courtes.',
      'Un objet de mail de moins de dix mots.',
      'Le message tient en cinq à huit lignes, avec une demande claire à la fin.',
      'Propose aussi une version plus formelle.',
    ],
  },
  cv: {
    label: 'Adapter mon CV à une offre',
    champs: ['poste', 'filiere'],
    role: 'Tu es un recruteur expérimenté.',
    tache: 'Je postule au poste de {poste}. Mon parcours : {filiere}.',
    regles: [
      'Liste les compétences que l’offre attend.',
      'Dis-moi quelles expériences mettre en avant et comment les formuler avec des verbes d’action.',
      'N’invente aucune expérience que je n’ai pas.',
    ],
  },
  expose: {
    label: 'Préparer un exposé',
    champs: ['sujet', 'filiere'],
    role: 'Tu es un enseignant qui aide à préparer une présentation orale.',
    tache: 'Je prépare un exposé de dix minutes sur {sujet}, niveau {filiere}.',
    regles: [
      'Propose un plan en trois parties avec une introduction qui accroche.',
      'Donne le contenu de huit diapositives au maximum, une idée par diapositive.',
      'Ajoute trois questions que le jury pourrait poser, avec des pistes de réponse.',
    ],
  },
};

// Pays avec la préposition qui convient (« au Sénégal », « en Côte d’Ivoire »).
export const pays = [
  ['Sénégal', 'au Sénégal'], ['Côte d’Ivoire', 'en Côte d’Ivoire'], ['Cameroun', 'au Cameroun'], ['Mali', 'au Mali'],
  ['Burkina Faso', 'au Burkina Faso'], ['Guinée', 'en Guinée'], ['Bénin', 'au Bénin'], ['Togo', 'au Togo'], ['Niger', 'au Niger'],
  ['RD Congo', 'en RD Congo'], ['Gabon', 'au Gabon'], ['Madagascar', 'à Madagascar'], ['Maroc', 'au Maroc'], ['Tunisie', 'en Tunisie'],
  ['Autre pays', 'en Afrique francophone'],
];
