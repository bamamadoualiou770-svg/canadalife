import { Link } from 'react-router'

export default function Introuvable() {
  return (
    <div className="pile">
      <h1 className="h1-section">Page introuvable</h1>
      <p className="sous-titre">Cette page n'existe pas ou a été déplacée.</p>
      <Link className="bouton-principal" to="/">Retour à l'accueil</Link>
    </div>
  )
}
