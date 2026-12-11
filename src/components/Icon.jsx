// Petites icônes SVG (trait) utilisées dans toute l'app.
const chemins = {
  ville: <><path d="M3 21h18" /><path d="M5 21V8l5-3v16" /><path d="M10 21V11h9v10" /><path d="M13 14h3M13 17h3" /></>,
  travail: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /><path d="M3 13h18" /></>,
  logement: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  etudes: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></>,
  accueil: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /></>,
  demarches: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8l1.5 1.5L13 7M9 14h6M9 17h4" /></>,
  lieu: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  retour: <path d="M15 18l-6-6 6-6" />,
  coche: <path d="M5 12l5 5 9-10" />,
  suivant: <path d="M9 18l6-6-6-6" />,
  externe: <><path d="M14 4h6v6" /><path d="M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
}

export default function Icon({ nom, taille = 22, epaisseur = 2 }) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {chemins[nom]}
    </svg>
  )
}
