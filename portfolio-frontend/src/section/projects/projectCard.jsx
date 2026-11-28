import { getProjects } from "../../services/projectsServies";
import { useState, useEffect } from "react";

function ProjectCard() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {

        const fetchProjects = async () => {

            try {

                const data = await getProjects();
                setProjects(data.Projects);

            } catch (err) {

                console.log("Projects fetching error:", err);

            }

        };

        fetchProjects();

    }, []);

    return (
        <>
            {projects.map((project, index) => (

                <article
                    className="engineering-project-card"
                    key={project._id}
                >

                    {/* Project Image */}
                    <div className="project-card__image-wrapper">

                        <img
                            src={project.image}
                            alt={project.title}
                            className="project-card__image"
                        />

                        <div className="project-card__image-overlay" />

                        <span className="project-card__number">
                            PROJECT / {String(index + 1).padStart(3, "0")}
                        </span>

                        <span className="project-card__status">
                            <span className="status-dot" />
                            PROJECT ARCHIVE
                        </span>

                    </div>

                    {/* Project Information */}
                    <div className="project-card__content">

                        <div className="project-card__heading">

                            <span className="project-card__label">
                                ENGINEERING / PROJECT
                            </span>

                            <span className="project-card__indicator">
                                <span />
                                SYSTEM READY
                            </span>

                        </div>

                        <h2 className="project-card__title">
                            {project.title}
                        </h2>

                        <p className="project-card__description">
                            {project.description}
                        </p>

                        {/* Action Buttons */}
                        <div className="project-card__actions">

                            {project.live && (
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-btn project-btn--live"
                                >
                                    <span>LIVE PREVIEW</span>
                                    <span className="project-btn__arrow">
                                        ↗
                                    </span>
                                </a>
                            )}

                            {project.code && (
                                <a
                                    href={project.code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-btn project-btn--code"
                                >
                                    <span>SOURCE CODE</span>
                                    <span className="project-btn__arrow">
                                        ↗
                                    </span>
                                </a>
                            )}

                        </div>

                    </div>

                    {/* Decorative HUD Elements */}
                    <span className="project-card__corner project-card__corner--tl" />
                    <span className="project-card__corner project-card__corner--tr" />
                    <span className="project-card__corner project-card__corner--bl" />
                    <span className="project-card__corner project-card__corner--br" />

                    <div className="project-card__scanline" />

                </article>

            ))}
        </>
    );
}

export default ProjectCard;