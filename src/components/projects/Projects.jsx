import { useEffect, useRef, useState } from 'react';
import './Projects.css'

const projects = [
    {
        id: 'sophie-bluel',
        category: 'OpenClassrooms · Développement web',
        title: 'Projet Sophie Bluel',
        subtitle: 'Portfolio d’architecte d’intérieur',
        description:
            'Réalisation d’un site dynamique avec une galerie de projets alimentée par une API et un espace administrateur.',
        skills: [
            'Manipuler le DOM avec JavaScript',
            'Récupérer et afficher des données depuis une API REST',
            'Créer une interface de connexion et gérer un jeton d’authentification',
            'Ajouter et supprimer des projets depuis une interface administrateur',
            'Gérer les formulaires et l’envoi d’images',
        ],
    },
    {
        id: 'nina-carducci',
        category: 'OpenClassrooms · Optimisation',
        title: 'Optimisation de Nina Carducci',
        subtitle: 'Site de photographe',
        description:
            'Analyse et amélioration du site afin de renforcer son référencement, ses performances et son accessibilité.',
        skills: [
            'Réaliser un audit avec des outils de mesure comme Lighthouse',
            'Améliorer les performances et le chargement des images',
            'Optimiser les balises meta et le référencement local',
            'Ajouter des données structurées et des métadonnées de partage',
            'Améliorer l’accessibilité et la structure des contenus',
            'Présenter les optimisations et leurs résultats dans un rapport',
        ],
    },
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (selectedProject && !dialog.open) {
            dialog.showModal();
        } else if (!selectedProject && dialog.open) {
            dialog.close();
        }
    }, [selectedProject]);

    const closeDialog = (event) => {
        if (event.target === event.currentTarget) {
            dialogRef.current?.close();
        }
    };

    return (
        <section className="projects-page">
            <header className="projects-heading">
                <p className="projects-eyebrow">Réalisations & apprentissages</p>
                <h1>Mes projets</h1>
                <p>
                    Découvrez les projets réalisés au cours de ma formation et
                    les compétences mises en pratique.
                </p>
            </header>

            <div className="projects-grid">
                {projects.map((project) => (
                    <button
                        className="project-card"
                        key={project.id}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setSelectedProject(project)}
                    >
                        <span className="project-card-category">{project.category}</span>
                        <span className="project-card-title">{project.title}</span>
                        <span className="project-card-subtitle">{project.subtitle}</span>
                        <span className="project-card-description">{project.description}</span>
                        <span className="project-card-link">Voir les compétences <span aria-hidden="true">→</span></span>
                    </button>
                ))}
            </div>

            <dialog
                className="project-dialog"
                ref={dialogRef}
                aria-labelledby="project-dialog-title"
                onClose={() => setSelectedProject(null)}
                onCancel={(event) => {
                    event.preventDefault();
                    setSelectedProject(null);
                }}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        event.preventDefault();
                        setSelectedProject(null);
                    }
                }}
                onClick={closeDialog}
            >
                {selectedProject && (
                    <article className="project-dialog-content">
                        <div className="project-dialog-heading">
                            <div>
                                <p className="projects-eyebrow">{selectedProject.category}</p>
                                <h2 id="project-dialog-title">{selectedProject.title}</h2>
                                <p className="project-dialog-subtitle">{selectedProject.subtitle}</p>
                            </div>
                            <button
                                className="project-dialog-close"
                                type="button"
                                aria-label="Fermer la fenêtre"
                                onClick={() => dialogRef.current?.close()}
                            >
                                ×
                            </button>
                        </div>

                        <p className="project-dialog-description">{selectedProject.description}</p>
                        <h3>Compétences mises en pratique</h3>
                        <ul className="project-skills">
                            {selectedProject.skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </article>
                )}
            </dialog>
        </section>
    )
}

export default Projects