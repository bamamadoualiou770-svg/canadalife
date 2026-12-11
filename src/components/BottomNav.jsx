import { NavLink } from 'react-router'
import Icon from './Icon'

const onglets = [
  { to: '/', icone: 'accueil', label: 'Accueil' },
  { to: '/demarches', icone: 'demarches', label: 'Démarches' },
  { to: '/ville', icone: 'ville', label: 'Ma ville' },
  { to: '/travail', icone: 'travail', label: 'Travail' },
  { to: '/logement', icone: 'logement', label: 'Logement' },
]

export default function BottomNav() {
  return (
    <nav className="nav" aria-label="Navigation principale">
      {onglets.map((o) => (
        // NavLink ajoute la classe "active" quand l'adresse correspond
        <NavLink key={o.to} to={o.to} end={o.to === '/'} className="onglet">
          <Icon nom={o.icone} />
          {o.label}
        </NavLink>
      ))}
    </nav>
  )
}
