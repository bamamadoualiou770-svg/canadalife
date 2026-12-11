import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header'
import Accueil from './components/Accueil'
import Demarches from './components/Demarches'
import DemarcheDetail from './components/DemarcheDetail'
import Section from './components/Section'
import Introuvable from './components/Introuvable'
import BottomNav from './components/BottomNav'
import { demarches } from './data/demarches'
import { sections } from './data/sections'
import './App.css'

const CLE_STOCKAGE = 'canadalife-demarches'

// Lit les démarches cochées sauvegardées dans le navigateur
function chargerFaites() {
  try {
    return JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || {}
  } catch {
    return {}
  }
}

// Remonte en haut de la page à chaque changement d'adresse
function RemonterEnHaut() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [faites, setFaites] = useState(chargerFaites)

  // Sauvegarde à chaque changement, pour garder la liste après un rechargement
  useEffect(() => {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(faites))
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [faites])

  function basculer(id) {
    setFaites((avant) => ({ ...avant, [id]: !avant[id] }))
  }

  const nbFaites = demarches.filter((d) => faites[d.id]).length

  return (
    <div className="app">
      <RemonterEnHaut />
      <Header />
      <main className="contenu">
        <Routes>
          <Route path="/" element={<Accueil faites={nbFaites} total={demarches.length} />} />
          <Route
            path="/demarches"
            element={<Demarches liste={demarches} faites={faites} basculer={basculer} />}
          />
          <Route
            path="/demarches/:id"
            element={<DemarcheDetail liste={demarches} faites={faites} basculer={basculer} />}
          />
          <Route path="/:sectionId" element={<Section sections={sections} />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
