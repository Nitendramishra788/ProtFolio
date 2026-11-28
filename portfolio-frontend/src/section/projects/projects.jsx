import ProjectCard from "../projects/projectCard";

function Projects() {
  return (
    <section className="engineering-projects" id="projects">

      {/* HUD Corners */}
      <span className="projects-corner projects-corner--tl" />
      <span className="projects-corner projects-corner--tr" />
      <span className="projects-corner projects-corner--bl" />
      <span className="projects-corner projects-corner--br" />

      {/* Header */}
      <div className="projects-header">

        <div className="projects-header__label">
          <span className="projects-header__dot" />
          PROJECTS / SYSTEM ARCHIVE
        </div>

        <div className="projects-header__status">
          <span />
          ARCHIVE ONLINE
        </div>

      </div>

      {/* Intro */}
      <div className="projects-intro">

        <div className="projects-intro__main">

          <span className="projects-eyebrow">
            ENGINEERING WORK
          </span>

          <h2 className="projects-title">
            SYSTEMS I
            <span> HAVE BUILT.</span>
          </h2>

          <p className="projects-description">
            A collection of projects, experiments, and digital systems
            built while exploring software engineering, backend
            architecture, and modern frontend development.
          </p>

        </div>

        {/* System Information */}
        <div className="projects-system-info">

          <div className="projects-system-info__item">
            <span>MODULE</span>
            <strong>PROJECTS</strong>
          </div>

          <div className="projects-system-info__item">
            <span>STATUS</span>
            <strong>ACTIVE</strong>
          </div>

          <div className="projects-system-info__item">
            <span>ARCHIVE</span>
            <strong>LIVE DATA</strong>
          </div>

        </div>

      </div>

      {/* Project Cards */}
      <div className="projects-grid">

        <ProjectCard/>

      </div>

      {/* Footer */}
      <div className="projects-footer">

        <span>
          MODULE // PROJECTS
        </span>

        <span>
          DATA_STREAM // LIVE
        </span>

        <span>
          ↓ CONTINUE EXPLORING
        </span>

      </div>

      {/* Scanline */}
      <div className="projects-scanline" />

    </section>
  );
}

export default Projects;