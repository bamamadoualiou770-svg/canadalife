import { Link } from 'react-router'
import Icon from './Icon'

const tuiles = [
  { id: 'ville', titre: 'Ma ville', texte: 'Transport, bibliothèque, services' },
  { id: 'travail', titre: 'Travail', texte: 'Job étudiant, CV, droits' },
  { id: 'logement', titre: 'Logement', texte: 'Trouver, signer, éviter les arnaques' },
  { id: 'etudes', titre: 'Études', texte: 'Cours, aide, dates importantes' },
]

export default function Accueil({ faites, total }) {
  const restantes = total - faites
  const pourcentage = Math.round((faites / total) * 100)
  const message =
    restantes === 0
      ? 'Bravo, toutes tes démarches sont faites !'
      : `Encore ${restantes} ${restantes > 1 ? 'étapes' : 'étape'} pour être bien installé.`

  return (
    <div className="pile">
      <div>
        <h1>Bienvenue à Toronto</h1>
        <p className="sous-titre">Tout ce qu'il faut pour réussir tes premières semaines au Canada.</p>
      </div>

      <section className="carte-progression">
        <div className="ligne-entre">
          <h2>Mes démarches</h2>
          <span>{faites} sur {total}</span>
        </div>
        <div className="barre barre-sombre">
          <div className="barre-remplie" style={{ width: `${pourcentage}%` }} />
        </div>
        <p>{message}</p>
        <Link className="bouton-clair" to="/demarches">Continuer ma liste</Link>
      </section>

      <h2 className="titre-groupe">Explorer</h2>
      <div className="grille">
        {tuiles.map((t) => (
          <Link key={t.id} className="tuile" to={`/${t.id}`}>
            <span className="icone-accent"><Icon nom={t.id} taille={24} /></span>
            <strong>{t.titre}</strong>
            <span className="petit">{t.texte}</span>
          </Link>
        ))}
      </div>

      <section className="carte">
        <div className="tag">Conseil du jour</div>
        <p>
          Prends ta carte de la Bibliothèque publique de Toronto : elle est gratuite et donne accès aux
          ordinateurs, au Wi-Fi et à des ateliers.
        </p>
      </section>
    </div>
  )
}
