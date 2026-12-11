// Contenu des fiches de l'Atelier (prototype : deux fiches publiées).
export const fiches = {
  'rediger-memoire-avec-chatgpt': {
    domaine: 'Études', num: 'E-01',
    titre: 'Rédiger son mémoire avec l’IA, sans tricher',
    seoTitle: 'Utiliser ChatGPT pour son mémoire : méthode et consignes en français',
    chapo: 'L’IA peut vous aider à trouver une problématique, bâtir un plan et clarifier vos phrases. Elle ne doit pas écrire le mémoire à votre place ni inventer vos sources. Voici la méthode, pas à pas.',
    public: 'Licence, master', duree: '30 min pour démarrer', cout: 'Gratuit',
    etapes: [
      ['Posez votre sujet et votre problématique', 'Donnez à l’IA votre sujet, votre filière et ce qui vous intéresse. Demandez-lui trois problématiques possibles et choisissez vous-même.'],
      ['Construisez le plan', 'Demandez un plan détaillé où chaque partie dit ce qu’elle démontre. Faites-le valider par votre directeur de mémoire.'],
      ['Cherchez les sources vous-même', 'Bibliothèque, Google Scholar, revues, rapports officiels. Chargez vos PDF dans NotebookLM pour poser des questions sur vos propres documents.'],
      ['Rédigez, puis faites relire', 'Écrivez vos parties vous-même. Utilisez l’IA pour repérer les phrases confuses et les répétitions, pas pour réécrire tout le texte.'],
    ],
    consignes: [
      ['Trouver une problématique', 'Tu es un directeur de mémoire exigeant et bienveillant.\nMon sujet : [votre sujet]. Je suis en [filière et niveau]. Pays : [votre pays].\nPropose trois problématiques possibles, chacune avec une phrase qui explique son intérêt et sa difficulté.\nNe cite aucune référence précise. Pose-moi ensuite deux questions pour m’aider à choisir.'],
      ['Bâtir le plan détaillé', 'Voici ma problématique : [votre problématique].\nPropose un plan en deux ou trois parties, avec des sous-parties.\nPour chaque sous-partie, écris en une phrase ce qu’elle démontre et quel type de source je dois chercher (enquête, statistiques officielles, articles scientifiques).\nN’invente aucun auteur, titre ou chiffre.'],
      ['Relire un passage', 'Voici un passage de mon mémoire : [collez au plus une page].\nNe le réécris pas. Signale les phrases trop longues, les répétitions et les affirmations qui manquent de source.\nPour chaque problème, propose une piste de correction en une ligne.'],
    ],
    outils: [
      ['ChatGPT', 'Gratuit', 'Problématique, plan, relecture'],
      ['Gemini', 'Gratuit', 'Même usage, avec un compte Google'],
      ['NotebookLM', 'Gratuit', 'Questions sur vos propres PDF, avec renvoi aux passages'],
      ['Zotero', 'Gratuit', 'Classer vos sources et générer la bibliographie'],
    ],
    verifier: 'Chaque citation, chaque chiffre et chaque référence doit venir d’une source que vous avez lue. Une IA peut inventer des auteurs et des titres qui n’existent pas.',
    declarer: 'Consultez le règlement de votre université. S’il ne dit rien, ajoutez une mention dans la partie méthodologie : quels outils, à quelles étapes, et ce que vous avez vérifié vous-même.',
    faq: [
      ['Peut-on utiliser ChatGPT pour un mémoire ?', 'Oui, pour trouver des idées, structurer un plan et améliorer la clarté, si votre établissement l’autorise et si vous le déclarez. Le texte, les analyses et les sources doivent rester les vôtres.'],
      ['ChatGPT peut-il trouver mes sources ?', 'Il peut indiquer quel type de source chercher, mais il lui arrive d’inventer des références. Cherchez et vérifiez chaque source vous-même.'],
    ],
  },
  'ecrire-email-professionnel': {
    domaine: 'Travail', num: 'T-01',
    titre: 'Écrire un email professionnel clair avec l’IA',
    seoTitle: 'Écrire un email professionnel avec ChatGPT : consignes en français',
    chapo: 'Demande de stage, relance de facture, réponse à un client mécontent : l’IA rédige un premier jet propre en quelques secondes. À vous de donner le contexte et de relire les noms, les dates et les montants.',
    public: 'Salariés, indépendants, étudiants', duree: '5 min', cout: 'Gratuit',
    etapes: [
      ['Dites à qui vous écrivez et pourquoi', 'Le destinataire, sa fonction, ce que vous attendez de lui. Plus le contexte est précis, moins vous aurez à corriger.'],
      ['Fixez le ton et la longueur', 'Courtois et direct, cinq à huit lignes, une seule demande claire à la fin.'],
      ['Demandez deux versions', 'Une version simple et une plus formelle. Gardez celle qui vous ressemble.'],
      ['Relisez avant d’envoyer', 'Noms, dates, montants et pièces jointes. Retirez toute formule que vous n’utiliseriez pas vous-même.'],
    ],
    consignes: [
      ['Demande ou proposition', 'Tu es un assistant de rédaction professionnelle.\nRédige un email à [destinataire et sa fonction] pour [ce que vous demandez ou proposez].\nContexte : [deux ou trois phrases].\nTon courtois et direct, cinq à huit lignes, une demande claire à la fin.\nPropose un objet de moins de dix mots, puis une version plus formelle.'],
      ['Relance polie', 'Rédige une relance courte pour [destinataire], à qui j’ai écrit le [date] au sujet de [objet], sans réponse.\nReste cordial, rappelle l’essentiel en une phrase et propose une date limite raisonnable.'],
      ['Répondre à un client mécontent', 'Un client m’écrit ceci : [collez son message, sans ses coordonnées].\nRédige une réponse qui reconnaît le problème, explique ce que nous allons faire et dans quel délai, sans promettre ce que je n’ai pas confirmé.\nTon calme et respectueux, moins de dix lignes.'],
    ],
    outils: [
      ['ChatGPT', 'Gratuit', 'Premier jet et variantes de ton'],
      ['Gemini', 'Gratuit', 'Même usage, avec un compte Google'],
      ['Copilot', 'Gratuit', 'Même usage, avec un compte Microsoft'],
      ['LanguageTool', 'Gratuit', 'Correction de l’orthographe et de la grammaire'],
    ],
    verifier: 'Les noms, les dates, les montants et les engagements. L’IA ne connaît pas votre dossier : elle peut ajouter une promesse ou un détail faux.',
    declarer: 'Ne collez pas de données sensibles (numéros de compte, mots de passe, informations médicales) dans un outil d’IA. Remplacez-les par des repères comme [montant] avant de coller.',
    faq: [
      ['Quelle IA gratuite pour écrire un email en français ?', 'ChatGPT, Gemini et Copilot ont tous une version gratuite qui écrit bien en français. La qualité dépend surtout du contexte que vous donnez.'],
      ['Le destinataire verra-t-il que l’email vient d’une IA ?', 'Souvent oui, si vous gardez des formules toutes faites. Relisez et remplacez-les par vos mots.'],
    ],
  },
};
