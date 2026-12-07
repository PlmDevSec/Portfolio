import './Parcours.css';

const Parcours = () => {
    return (
        <div className="parcours-page">
            <header className="parcours-heading">
                <p className="parcours-eyebrow">Mon parcours professionnel</p>
                <h1>Un parcours, de nouveaux objectifs</h1>
                <p className="parcours-intro">
                    De la cuisine à la gendarmerie, puis au développement web :
                    des expériences différentes qui mènent aujourd'hui vers la
                    cybersécurité.
                </p>
            </header>

            <section className="parcours-card" aria-label="Étapes de mon parcours">
                <ol className="parcours-timeline">
                    <li className="parcours-step">
                        <span className="parcours-step-number" aria-hidden="true">01</span>
                        <div>
                            <p className="parcours-step-label">Premières expériences</p>
                            <h2>La cuisine</h2>
                            <p>
                                Mon début de parcours dans le domaine de la
                                cuisine m'a appris le sens du travail en équipe,
                                l'organisation et l'adaptation au quotidien.
                            </p>
                        </div>
                    </li>
                    <li className="parcours-step">
                        <span className="parcours-step-number" aria-hidden="true">02</span>
                        <div>
                            <p className="parcours-step-label">4 ans d'engagement</p>
                            <h2>Sous-officier de gendarmerie</h2>
                            <p>
                                Pendant quatre ans, j'ai exercé comme
                                sous-officier de gendarmerie. Cette expérience
                                m'a apporté rigueur, sens des responsabilités,
                                discipline et capacité à travailler en équipe.
                            </p>
                        </div>
                    </li>
                    <li className="parcours-step">
                        <span className="parcours-step-number" aria-hidden="true">03</span>
                        <div>
                            <p className="parcours-step-label">Reconversion</p>
                            <h2>Développement web</h2>
                            <p>
                                J'ai choisi de me reconvertir dans le
                                développement web et d'en acquérir les bases
                                avec la formation OpenClassrooms de
                                développeur web.
                            </p>
                        </div>
                    </li>
                </ol>

                <aside className="parcours-next-step">
                    <h2>Cap sur la cybersécurité</h2>
                    <p>
                        Le développement web constitue une première étape dans
                        mon projet professionnel. Je souhaite poursuivre mon
                        apprentissage et évoluer vers la cybersécurité, un
                        domaine où ma curiosité technique et mon expérience
                        peuvent se compléter.
                    </p>
                </aside>
            </section>
        </div>
    );
};

export default Parcours;