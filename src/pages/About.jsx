import { Reveal, SectionHead } from '../components/motion';

export default function About() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <SectionHead i={0} eyebrow={"About"} title={"Code that ships, and numbers to prove it"} />
          <div className="about-grid">
            <Reveal i={1} className="about-text">
              <p>
                {"I'm currently pursuing my "}
                <strong>B.Tech in Artificial Intelligence and Data Science</strong>
                {" at Dr. NGP Institute of Technology, Coimbatore, expected 2027. Most of what I know, though, came from shipping things: two internships where I moved from writing React components to leading a four-person sprint team."}
              </p>
              <p>
                {"I like the full stack for the same reason I like data — nothing is finished until the pipeline runs end to end. I've built "}
                <strong>RESTful APIs</strong>
                {", optimized "}
                <strong>SQL queries</strong>
                {" under real concurrent load, and wired "}
                <strong>machine learning models</strong>
                {" straight into web interfaces so the prediction shows up where someone can actually use it."}
              </p>
            </Reveal>
            <Reveal i={2}>
              <div className="skill-group">
                <div className="skill-group-title">Languages</div>
                <div className="chip-row">
                  <div className="chip">JavaScript (ES6+)</div>
                  <div className="chip">Java</div>
                  <div className="chip">Python</div>
                  
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-title">Frontend</div>
                <div className="chip-row">
                  <div className="chip">React.js</div>
                  <div className="chip">HTML5</div>
                  <div className="chip">CSS3</div>
                  <div className="chip">Responsive Design</div>
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-title">{"Backend & Database"}</div>
                <div className="chip-row">
                  <div className="chip">Node.js</div>
                  <div className="chip">REST APIs</div>
                  <div className="chip">SQL</div>
                  <div className="chip">MySQL</div>
                  <div className="chip">Query Optimization</div>
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-title">{"Tools & Concepts"}</div>
                <div className="chip-row">
                  <div className="chip">Git / GitHub</div>
                  <div className="chip">VS Code</div>
                  <div className="chip">Supabase</div>
                  <div className="chip">UI/UX</div>
                  <div className="chip">Data Structures</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
