import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Artificial Intelligence & Data Science</h4>
                <h5>VIIT, Pune</h5>
              </div>
              <h3>2023–2027</h3>
            </div>
            <p>
              CGPA: 8.91/10. Built strong foundations in machine learning, NLP, deep learning, cybersecurity, and networking.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Leadership & Activities</h4>
                <h5>NSS VIIT and Cybercell VIIT</h5>
              </div>
              <h3>2024–2025</h3>
            </div>
            <p>
              Served as University Representative at NSS VIIT and as a Tech Team Member at Cybercell VIIT, contributing to collaborative and security-focused initiatives.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Focus</h4>
                <h5>Agentic AI, RAG, Security</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Exploring AI systems, secure deployments, and real-world applications in agentic AI infrastructure, web security, and MLOps-oriented workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
