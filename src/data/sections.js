// Contenu des sections Ma ville, Travail, Logement et Études.
export const sections = {
  ville: {
    titre: 'Ma ville',
    intro: "Les bases pour se déplacer et trouver de l'aide à Toronto.",
    fiches: [
      { tag: 'Transport', titre: 'TTC et carte PRESTO', texte: 'Métro, bus et tramway fonctionnent avec la carte PRESTO. Renseigne-toi sur les tarifs pour étudiants postsecondaires.' },
      { tag: 'Gratuit', titre: 'Bibliothèque publique de Toronto', texte: 'Carte gratuite pour les résidents : livres, ordinateurs, Wi-Fi, ateliers.' },
      { tag: 'Aide', titre: '211 Ontario', texte: 'Composer le 211 pour trouver des services près de chez toi : alimentation, logement, santé, emploi.' },
      { tag: 'Accompagnement', titre: 'Centres pour nouveaux arrivants', texte: "Des organismes d'établissement offrent un accompagnement gratuit, souvent en français." },
    ],
  },
  travail: {
    titre: 'Travail',
    intro: 'Trouver un job étudiant en respectant les règles de ton permis.',
    fiches: [
      { tag: 'Avant tout', titre: 'Lis les conditions de ton permis', texte: "Le nombre d'heures autorisées hors campus est fixé par IRCC : vérifie sur le site officiel avant d'accepter un poste." },
      { tag: 'Obligatoire', titre: 'Ton NAS', texte: "Ton employeur te le demandera dès l'embauche." },
      { tag: 'CV', titre: 'Le format canadien', texte: 'Une à deux pages, sans photo, sans âge ni situation familiale. Mets en avant tes compétences.' },
      { tag: 'Campus', titre: 'Service emploi du collège', texte: 'Offres sur le campus, relecture de CV, préparation aux entrevues.' },
    ],
  },
  logement: {
    titre: 'Logement',
    intro: 'Se loger sans mauvaise surprise.',
    fiches: [
      { tag: 'Attention', titre: 'Évite les arnaques', texte: "Ne paie jamais avant d'avoir visité le logement (ou vu une visite vidéo en direct) et signé un bail." },
      { tag: 'Bail', titre: "Le bail type de l'Ontario", texte: 'La plupart des locations doivent utiliser ce formulaire officiel. Demande-le.' },
      { tag: 'Options', titre: 'Résidence ou colocation', texte: "Compare le prix, le trajet jusqu'au campus et ce qui est inclus (chauffage, Internet)." },
      { tag: 'Tes droits', titre: 'Commission de la location immobilière', texte: 'Elle règle les conflits entre locataires et propriétaires en Ontario.' },
    ],
  },
  etudes: {
    titre: 'Études',
    intro: 'Bien démarrer ta session.',
    fiches: [
      { tag: 'En ligne', titre: 'Brightspace', texte: 'Tes cours, travaux à remettre et notes au même endroit. Active les notifications.' },
      { tag: 'Aide', titre: "Tutorat et centre d'aide", texte: "Demande de l'aide tôt dans la session, pas la veille de l'examen." },
      { tag: 'Dates', titre: 'Le calendrier scolaire', texte: "Note les dates limites d'abandon de cours et de paiement des frais." },
    ],
  },
}
