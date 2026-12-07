import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from '../header/Header.jsx'
import Footer from '../footer/Footer.jsx'
import './Layout.css'

const Layout = () => {
    return (
        <div className="layout">
            <Header />

            <main>
                <Suspense fallback={<div className="route-loading" role="status">Chargement de la page…</div>}>
                    <Outlet />
                </Suspense>
            </main>
            
            <Footer />

        </div>
    )
}

export default Layout 