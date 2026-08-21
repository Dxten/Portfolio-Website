import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              MAHESH
              <br />
              <span>MORE</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>AI/ML Engineer</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Agentic AI</div>
              <div className="landing-h2-2">Cybersecurity</div>
            </h2>
            <h2>
              <div className="landing-h2-info">RAG Systems</div>
              <div className="landing-h2-info-1">Secure ML</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
