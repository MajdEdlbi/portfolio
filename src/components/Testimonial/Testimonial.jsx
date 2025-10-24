import PropTypes from "prop-types";
import SectionHeading from "../SectionHeading/SectionHeading";

const Skills = () => {
  const skills = [
    {
      name: "React.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description:
        "Building dynamic, high-performance UIs using React components, hooks, and context API.",
    },
    {
      name: "Next.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg",
      description:
        "Creating modern full-stack web apps with server-side rendering and static site generation.",
    },
    {
      name: "Tailwind CSS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/2560px-Tailwind_CSS_Logo.svg.png",
      description:
        "Designing responsive, modern layouts with utility-first CSS and custom styling.",
    },
    {
      name: "Node.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      description:
        "Developing scalable backend applications and RESTful APIs with Node.js and Express.",
    },
    {
      name: "TypeScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      description:
        "Writing type-safe, maintainable code for both frontend and backend projects.",
    },
    {
      name: "MongoDB",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      description:
        "Managing flexible NoSQL databases optimized for speed, scalability, and modern web apps.",
    },
   {
      name: "Angular",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
      description:
        "Developing structured and scalable single-page applications with TypeScript and Angular framework.",
    },
     {
      name: "Laravel",
      logo: "https://repository-images.githubusercontent.com/734017079/2640ebcb-10e8-4514-adaa-6f46fbacadb1",
      description:
        "Building clean and maintainable backend applications with Laravel’s elegant PHP framework.",
    },
    {
      name: "PowerApps",
      logo: "https://kpisolutions.nl/wp-content/uploads/2023/11/KPI-Solutions-API-koppeling-connector-PowerApps-microsoft.png",
      description:
        "Designing low-code business applications and integrating with Power BI, Automate, and Dataverse.",
    },
    {
      name: "Git & GitHub",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      description:
        "Version control and collaboration using Git branching, pull requests, and CI/CD workflows.",
    },
 
  ];

  return (
    <section id="Skills" className="section skills-section bg-g">
      <div className="container">
        <SectionHeading title="My Skills" subTitle="Skills" />
        <div className="row gy-4 mt-4">
          {skills.map((skill, index) => (
            <div
              className="col-md-6 col-lg-4"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="skill-card text-center p-4 h-100 shadow-lg  hover-shadow transition">
                <div className="skill-icon mb-3">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="img-fluid"
                    style={{ width: "120px", height: "60px" }}
                  />
                </div>
                <h5 className="fw-bold mb-2">{skill.name}</h5>
                <p className="text-white mb-0">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Skills.propTypes = {
  data: PropTypes.object,
};

export default Skills;
