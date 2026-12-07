import './Veille.css';

const Veille = () => {
    return (
        <div className="veille-page">
            <header className="veille-heading">
                <p className="veille-eyebrow">Surveillance & actualités</p>
                <h1>Ma veille technologique</h1>
            </header>

            <section className="veille-panel" aria-labelledby="veille-panel-title">
                <div className="veille-panel-top">
                    <span className="veille-window-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </span>
                    <span className="veille-module-name">CYBER_WATCH</span>
                    <span className="veille-status">
                        <span className="veille-status-dot" aria-hidden="true" />
                        EN PRÉPARATION
                    </span>
                </div>

                <div className="veille-panel-content">
                    <div className="veille-signal" aria-hidden="true">
                        <span className="veille-signal-ring veille-signal-ring-outer" />
                        <span className="veille-signal-ring veille-signal-ring-inner" />
                        <span className="veille-signal-core" />
                    </div>

                    <p className="veille-console-label">INITIALISATION DU MODULE</p>
                    <h2 id="veille-panel-title">La veille arrive bientôt ici.</h2>
                    <p className="veille-message">
                        Je prépare un espace dédié aux actualités et aux sujets
                        qui font évoluer la cybersécurité. Revenez prochainement
                        pour découvrir les premières publications.
                    </p>

                    <div className="veille-loading" role="status" aria-label="Page en cours de préparation">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                </div>

                <div className="veille-panel-footer">
                    <span>ÉTAT : CONFIGURATION EN COURS</span>
                    <span>ACCÈS PUBLIC BIENTÔT DISPONIBLE</span>
                </div>
            </section>
        </div>
    );
};

export default Veille;
