import { lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import Network from '../components/networkBackground/NetworkBackground.jsx'
import Layout from '../components/layout/Layout.jsx'
import About from '../pages/about/About.jsx'

const Home = lazy(() => import('../pages/home/Home.jsx'))
const Contact = lazy(() => import('../pages/contact/Contact.jsx'))
const Projects = lazy(() => import('../pages/projects/Projects.jsx'))
const Parcours = lazy(() => import('../pages/parcours/Parcours.jsx'))
const Formations = lazy(() => import('../pages/formations/Formations.jsx'))
const Veille = lazy(() => import('../pages/veille/Veille.jsx'))


const Router = () => {
    return (
        <BrowserRouter>
            <Network />
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/a-propos" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/projets" element={<Projects />} />
                        <Route path="/parcours" element={<Parcours />} />
                        <Route path="/formations" element={<Formations />} />
                        <Route path="/veille" element={<Veille />} />
                    </Route>
                </Routes>
        </BrowserRouter>
    )
}

export default Router