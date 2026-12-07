import './Formations.css';

const Formations = () => {
    return (
        <div className="formations-page">
            <header className="formations-heading">
                <p className="formations-eyebrow">Mon parcours d'apprentissage</p>
                <h1>Formation</h1>
                <p className="formations-intro">
                    Les bases du développement web, au service de mon intérêt
                    pour la cybersécurité.
                </p>
            </header>

            <article className="formation-card">
                <div className="formation-card-heading">
                    <div>
                        <p className="formation-provider">OpenClassrooms</p>
                        <h2>Développeur web</h2>
                    </div>
                    <span className="formation-badge">Développement web</span>
                </div>
                <p className="formation-description">
                    Cette formation m'a permis de découvrir les étapes de
                    création d'un site web, de la structure des pages à leur
                    mise en forme et à l'ajout d'interactions.
                </p>

                <h3>Compétences développées</h3>
                <ul className="formation-skills">
                    <li>Structurer des pages avec HTML</li>
                    <li>Créer des interfaces adaptables avec CSS</li>
                    <li>Ajouter des interactions avec JavaScript</li>
                    <li>Construire des interfaces avec React</li>
                    <li>Utiliser Git et GitHub pour suivre un projet</li>
                </ul>

                <div className="formation-cyber-note">
                    <h3>Un socle utile en cybersécurité</h3>
                    <p>
                        Comprendre comment une interface et une application web
                        sont construites m'aide à mieux appréhender leurs enjeux
                        de sécurité et à garder de bons réflexes dès la
                        conception.
                    </p>
                </div>
            </article>
        </div>
    );
};

export default Formations;
