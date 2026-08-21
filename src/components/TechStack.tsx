const skills = [
  { name: "Python", image: "/images/python.svg" },
  { name: "JavaScript", image: "/images/javascript.svg" },
  { name: "React", image: "/images/react.webp" },
  { name: "HTML5", image: "/images/html5.svg" },
  { name: "CSS3", image: "/images/css3.svg" },
  { name: "Flask", image: "/images/flask.svg" },
  { name: "FastAPI", image: "/images/fastapi.png" },
  { name: "TensorFlow", image: "/images/tensorflow.svg" },
  { name: "PyTorch", image: "/images/pytorch.svg" },
  { name: "PostgreSQL", image: "/images/skills/postgresql.svg" },
  { name: "MySQL", image: "/images/mysql.webp" },
 
  { name: "Git", image: "/images/git.svg" },
  { name: "Linux", image: "/images/linux.svg" },
  { name: "Machine Learning", image: "/images/ml.png" },
  { name: "Deep Learning", image: "/images/dl.png" },
  { name: "Natural Language Processing", image: "/images/nlp.png" },
  { name: "RAG", image: "/images/rag.png" },
  { name: "Prompt Engineering", image: "/images/prompt.png" },
  { name: "LLM", image: "/images/LLM.png" },
];

const TechStack = () => {
  return (
    <div className="techstack">
      <h2>My Techstack</h2>
      <div className="tech-grid">
        {skills.map((skill) => (
          <div className="tech-card" key={skill.name}>
            {skill.image ? (
              <img src={skill.image} alt={skill.name} />
            ) : (
              <div className="tech-placeholder">{skill.name}</div>
            )}
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
