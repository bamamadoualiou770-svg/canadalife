import { Link } from 'react-router'
import Icon from './Icon'

export default function Demarches({ liste, faites, basculer }) {
  const nbFaites = liste.filter((d) => faites[d.id]).length
  const pourcentage = Math.round((nbFaites / liste.length) * 100)

  return (
    <div className="pile">
      <div>
        <h1 className="h1-section">Mes démarches</h1>
        <p className="sous-titre">
          Coche chaque étape quand elle est faite, ou touche-la pour voir le détail. {nbFaites} sur{' '}
          {liste.length} terminées.
        </p>
      </div>
      <div className="barre">
        <div className="barre-remplie" style={{ width: `${pourcentage}%` }} />
      </div>

      <ul className="liste">
        {liste.map((d) => {
          const fait = !!faites[d.id]
          return (
            <li key={d.id} className={`etape ${fait ? 'etape-faite' : ''}`}>
              <button
                className="case"
                onClick={() => basculer(d.id)}
                aria-pressed={fait}
                aria-label={`${d.titre} : ${fait ? 'faite' : 'à faire'}`}
              >
                {fait && <Icon nom="coche" taille={14} epaisseur={3} />}
              </button>
              <Link className="etape-lien" to={`/demarches/${d.id}`}>
                <span className="etape-textes">
                  <strong>{d.titre}</strong>
                  <span className="petit">{d.texte}</span>
                </span>
                <span className="chevron"><Icon nom="suivant" taille={18} /></span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
