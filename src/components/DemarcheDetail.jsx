import { Link, useParams } from 'react-router'
import Icon from './Icon'
import Introuvable from './Introuvable'

export default function DemarcheDetail({ liste, faites, basculer }) {
  const { id } = useParams() // l'id vient de l'adresse : /demarches/:id
  const demarche = liste.find((d) => d.id === id)

  if (!demarche) return <Introuvable />

  const fait = !!faites[demarche.id]

  return (
    <div className="pile">
      <Link className="lien-retour" to="/demarches">
        <Icon nom="retour" taille={16} /> Mes démarches
      </Link>

      <div>
        <div className={`statut ${fait ? 'statut-fait' : ''}`}>{fait ? 'Faite' : 'À faire'}</div>
        <h1 className="h1-section">{demarche.titre}</h1>
        <p className="sous-titre">{demarche.pourquoi}</p>
      </div>

      <section className="carte">
        <h2 className="h2-carte">Ce qu'il faut apporter</h2>
        <ul className="puces">
          {demarche.documents.map((doc) => (
            <li key={doc}>{doc}</li>
          ))}
        </ul>
      </section>

      <section className="carte">
        <h2 className="h2-carte">Les étapes</h2>
        <ol className="numeros">
          {demarche.etapes.map((etape) => (
            <li key={etape}>{etape}</li>
          ))}
        </ol>
      </section>

      {demarche.lien && (
        <a className="lien-officiel" href={demarche.lien.url} target="_blank" rel="noopener noreferrer">
          <span>
            <span className="tag">Source officielle</span>
            <br />
            {demarche.lien.label}
          </span>
          <Icon nom="externe" taille={18} />
        </a>
      )}

      <button className={`bouton-principal ${fait ? 'bouton-fait' : ''}`} onClick={() => basculer(demarche.id)}>
        {fait ? (
          <>
            <Icon nom="coche" taille={18} epaisseur={3} /> Faite — annuler
          </>
        ) : (
          'Marquer comme faite'
        )}
      </button>
    </div>
  )
}
