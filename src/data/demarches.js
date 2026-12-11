// Liste des démarches à faire en arrivant à Toronto.
// Chaque démarche a une page de détail : /demarches/<id>
// Pour en ajouter une : copie un objet et donne-lui un id unique (sans espace ni accent).
export const demarches = [
  {
    id: 'nas',
    titre: 'Obtenir mon NAS',
    texte: "Numéro d'assurance sociale, demandé à Service Canada. Gratuit et nécessaire pour travailler.",
    pourquoi:
      "Le NAS est un numéro à 9 chiffres dont tu as besoin pour travailler au Canada et recevoir un salaire. Sans lui, un employeur ne peut pas te payer.",
    documents: [
      'Ton passeport',
      "Ton permis d'études (il doit mentionner que tu as le droit de travailler)",
      'Une adresse au Canada',
    ],
    etapes: [
      'Fais la demande en ligne, par la poste ou en personne dans un Centre Service Canada.',
      "Présente tes documents d'origine (pas de photocopies en personne).",
      'Reçois ton NAS. Le service est gratuit.',
      "Garde ton NAS confidentiel : donne-le seulement à ton employeur, ta banque ou l'impôt.",
    ],
    lien: {
      label: 'Numéro d’assurance sociale — Canada.ca',
      url: 'https://www.canada.ca/fr/emploi-developpement-social/services/numero-assurance-sociale.html',
    },
  },
  {
    id: 'banque',
    titre: 'Ouvrir un compte bancaire',
    texte: "Apporte ton passeport et ton permis d'études. Demande les forfaits étudiants ou nouveaux arrivants.",
    pourquoi:
      "Un compte canadien te permet de recevoir ton salaire, payer ton loyer et éviter les frais de change à chaque transaction.",
    documents: [
      'Ton passeport',
      "Ton permis d'études",
      "Ta lettre d'admission ou une preuve d'inscription au collège",
      'Une preuve d’adresse si tu en as une (bail, lettre officielle)',
    ],
    etapes: [
      'Compare les forfaits « étudiant » ou « nouvel arrivant » de plusieurs banques (frais mensuels, retraits gratuits).',
      'Prends rendez-vous en succursale ou en ligne.',
      'Demande une carte de débit et, si possible, une carte de crédit à petite limite pour commencer ton historique de crédit.',
    ],
    lien: {
      label: 'Agence de la consommation en matière financière du Canada',
      url: 'https://www.canada.ca/fr/agence-consommation-matiere-financiere.html',
    },
  },
  {
    id: 'sante',
    titre: 'Vérifier mon assurance santé',
    texte: "Les étudiants internationaux ne sont en général pas couverts par l'OHIP : vérifie le régime de ton collège.",
    pourquoi:
      "Une visite chez le médecin ou à l'urgence peut coûter très cher sans assurance. Ton collège a souvent un régime obligatoire pour les étudiants internationaux.",
    documents: ['Ta carte étudiante', "Ton numéro d'étudiant"],
    etapes: [
      "Demande au bureau international de ton collège quel régime d'assurance s'applique à toi.",
      "Récupère ta carte ou ton attestation d'assurance (souvent dans une appli).",
      'Repère une clinique sans rendez-vous près de chez toi, pour ne pas aller à l’urgence pour rien.',
    ],
    lien: {
      label: 'Assurance-santé de l’Ontario (OHIP) — ontario.ca',
      url: 'https://www.ontario.ca/fr/page/demander-une-couverture-sante-de-lontario-et-obtenir-une-carte-sante',
    },
  },
  {
    id: 'presto',
    titre: 'Prendre ma carte PRESTO',
    texte: 'Pour le métro, les bus et les tramways de la TTC.',
    pourquoi:
      'La carte PRESTO sert à payer le métro, le bus et le tramway de la TTC, et aussi d’autres réseaux de la région.',
    documents: ['Un moyen de paiement'],
    etapes: [
      'Achète une carte dans une station de métro, en pharmacie participante ou en ligne.',
      'Recharge-la en ligne, dans l’appli PRESTO ou aux machines des stations.',
      'Enregistre ta carte en ligne : si tu la perds, ton solde est protégé.',
      'Renseigne-toi auprès de ton collège sur les tarifs pour étudiants postsecondaires.',
    ],
    lien: { label: 'PRESTO', url: 'https://www.prestocard.ca/fr' },
  },
  {
    id: 'tel',
    titre: 'Avoir un numéro canadien',
    texte: 'Utile pour la banque, les employeurs et les applis.',
    pourquoi:
      'Les employeurs, la banque et beaucoup d’applis te demanderont un numéro canadien pour te joindre ou vérifier ton identité.',
    documents: ['Ton passeport', 'Un moyen de paiement'],
    etapes: [
      'Commence par un forfait prépayé : pas de contrat ni de vérification de crédit.',
      'Compare les forfaits des opérateurs à petit prix (appels, textos, données).',
      'Vérifie que ton téléphone est déverrouillé pour accepter une carte SIM ou une eSIM canadienne.',
    ],
    lien: null,
  },
  {
    id: 'docs',
    titre: "Mettre mes documents à l'abri",
    texte: "Passeport, permis d'études, lettre d'admission : garde une copie numérique de chacun.",
    pourquoi:
      "Si tu perds un document, une copie t'aidera beaucoup pour le remplacer. Surveille aussi la date d'expiration de ton permis d'études.",
    documents: ['Passeport', "Permis d'études", "Lettre d'admission", 'Relevés de notes et diplômes'],
    etapes: [
      'Scanne ou photographie chaque document.',
      'Range les copies dans un dossier sécurisé (cloud avec mot de passe fort).',
      'Garde les originaux dans un endroit sûr chez toi, pas dans ton sac.',
      "Note dans ton calendrier la date d'expiration de ton permis d'études.",
    ],
    lien: {
      label: 'Immigration, Réfugiés et Citoyenneté Canada',
      url: 'https://www.canada.ca/fr/immigration-refugies-citoyennete.html',
    },
  },
]
