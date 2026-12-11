import { Link, useParams } from 'react-router'
import Icon from './Icon'
import Introuvable from './Introuvable'

export default function Section({ sections }) {
  const { sectionId } = useParams() // ville, travail, logement ou etudes
  const section = sections[sectionId]

  if (!section) return <Introuvable />

  return (
    <div className="pile">
      <Link className="lien-retour" to="/">
        <Icon nom="retour" taille={16} /> Accueil
      </Link>
      <div>
        <h1 className="h1-section">{section.titre}</h1>
        <p className="sous-titre">{section.intro}</p>
      </div>
      {section.fiches.map((f) => (
        <article key={f.titre} className="carte">
          <div className="tag">{f.tag}</div>
          <h3>{f.titre}</h3>
          <p>{f.texte}</p>
        </article>
      ))}
    </div>
  )
}
