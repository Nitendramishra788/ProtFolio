import SkillsCard from "../skills/skillsCard"

function Skills() {
  return (
    <section className="engineering-skills" id="skills">

      {/* HUD Corners */}
      <span className="skills-corner skills-corner--tl" />
      <span className="skills-corner skills-corner--tr" />
      <span className="skills-corner skills-corner--bl" />
      <span className="skills-corner skills-corner--br" />

      {/* Header */}
      <div className="skills-header">

        <div className="skills-header__label">
          <span className="skills-header__dot" />
          SKILLS / TECHNICAL SYSTEMS
        </div>

        <div className="skills-header__status">
          <span />
          SYSTEM READY
        </div>

      </div>

      {/* Intro */}
      <div className="skills-intro">

        <div className="skills-intro__main">

          <span className="skills-eyebrow">
            TECHNOLOGY STACK
          </span>

          <h2 className="skills-title">
            TOOLS I
            <span> BUILD WITH.</span>
          </h2>

          <p className="skills-description">
            Technologies and tools I use to design,
            build, connect, and maintain digital systems.
          </p>

        </div>

        <div className="skills-system-info">

          <div className="skills-system-info__item">
            <span>MODULE</span>
            <strong>SKILLS</strong>
          </div>

          <div className="skills-system-info__item">
            <span>STATUS</span>
            <strong>ACTIVE</strong>
          </div>

          <div className="skills-system-info__item">
            <span>STACK</span>
            <strong>FULL STACK</strong>
          </div>

        </div>

      </div>

      {/* Skills */}
      <div className="skills-grid">

        {/* <EngineeringSkillCard /> */}
        <SkillsCard/>

      </div>

      {/* Footer */}
      <div className="skills-footer">

        <span>
          MODULE // SKILLS
        </span>

        <span>
          DATA_STREAM // LIVE
        </span>

        <span>
          ↓ CONTINUE EXPLORING
        </span>

      </div>

      {/* Scanline */}
      <div className="skills-scanline" />

    </section>
  );
}

export default Skills;