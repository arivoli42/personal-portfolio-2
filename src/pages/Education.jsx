import { Reveal, SectionHead } from '../components/motion';

export default function Education() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <SectionHead i={0} eyebrow={"Education"} title={"Where the fundamentals came from"} />
          <Reveal i={1} className="edu-grid">
            <div className="edu-item">
              <div className="edu-school">Dr. NGP Institute of Technology, Coimbatore</div>
              <div className="edu-degree">{"B.Tech, Artificial Intelligence & Data Science"}</div>
              <div className="edu-meta">EXPECTED 2027 · CGPA 7.1 / 10.0</div>
            </div>
            <div className="edu-item">
              <div className="edu-school">G.G.S.M Matric Higher Secondary School, Mayiladuthurai</div>
              <div className="edu-degree">HSC — Class 12, State Board</div>
              <div className="edu-meta">2023 · 85%</div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
