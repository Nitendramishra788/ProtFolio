import { getSkills } from "../../services/skillsServies";
import { useState, useEffect } from "react";

function SkillsCard() {

    const [skills, setSkills] = useState([]);

    useEffect(() => {

        const fetchSkills = async () => {

            try {

                const data = await getSkills();

                console.log("Skills API Data:", data);

                setSkills(data.skills);

            } catch (err) {

                console.log("Skills fetch Error:", err);

            }

        };

        fetchSkills();

    }, []);

    return (
        <>
            {skills.map((skill) => (

                <div
                    className="engineering-skill-card"
                    key={skill._id}
                >

                    <div className="skill-card__corner skill-card__corner--tl" />
                    <div className="skill-card__corner skill-card__corner--tr" />
                    <div className="skill-card__corner skill-card__corner--bl" />
                    <div className="skill-card__corner skill-card__corner--br" />

                    <div className="skill-card__image-wrapper">
                        <img
                            src={skill.image}
                            alt={skill.name}
                            className="skill-card__image"
                        />
                    </div>

                    <h3 className="skill-card__name">
                        {skill.title}
                    </h3>

                    <div className="skill-card__bottom-line" />

                </div>

            ))}
        </>
    );
}

export default SkillsCard;