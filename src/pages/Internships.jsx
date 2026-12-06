import { Reveal, SectionHead } from '../components/motion';

export default function Internships() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <SectionHead i={0} eyebrow={"Internships"} title={"Two internships, one habit of measuring everything"} />
          <Reveal i={1} className="timeline">
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-head">
                <h3 className="tl-role">Software Developer Trainee</h3>
                <div className="tl-date">Sep 2026 – Nov 2026 · Chennai, India</div>
              </div>
              <div className="tl-company">Enerdigits Technologies Pvt Ltd</div>
              <div className="project-tags" style={{ margin: "10px 0 14px" }}>
                <span>React.js</span>
                <span>Java</span>
                <span>JavaScript</span>
                <span>Supabase</span>
              </div>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem", maxWidth: "620px", marginBottom: "14px" }}>A 3-month structured training program covering software engineering and JavaScript application development, applying React.js, Java, and modern web technologies in a collaborative, fast-paced team environment.</p>
              <ul>
                <li>Worked on software engineering and JavaScript application development projects, applying React.js, Java, and modern web technologies in a collaborative, fast-paced team environment.</li>
                <li>Contributed to company client projects as part of a 3-month structured training program, while maintaining strict confidentiality of client and company information.</li>
              </ul>
              <div className="project-stats" style={{ marginTop: "16px" }}>
                <div className="project-stat">
                  <b>60%</b>
                  <span>FASTER PAGE LOADS</span>
                </div>
                <div className="project-stat">
                  <b>2</b>
                  <span>DEVELOPERS LED</span>
                </div>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div className="tl-head">
                <h3 className="tl-role">Full Stack Development Intern</h3>
                <div className="tl-date">Jan 2026 · Bangalore, India</div>
              </div>
              <div className="tl-company">Internzvalley</div>
              <div className="project-tags" style={{ margin: "10px 0 14px" }}>
                <span>React.js</span>
                <span>Node.js</span>
                <span>REST API</span>
              </div>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem", maxWidth: "620px", marginBottom: "14px" }}>Worked across the full stack on a product team, moving from implementing individual React components to owning features end-to-end and coordinating the people building them.</p>
              <ul>
                <li>Engineered responsive web applications using React.js and Node.js, cutting page load times by 20% and improving cross-device compatibility across mobile, tablet, and desktop.</li>
                <li>Designed and implemented RESTful APIs connecting React frontend components with Node.js backend services, enabling seamless data flow and full CRUD operations.</li>
                <li>Led a cross-functional team of 4 developers through feature-complete agile sprints, coordinating task delegation, code reviews, and stakeholder updates.</li>
              </ul>
              <div className="project-stats" style={{ marginTop: "16px" }}>
                <div className="project-stat">
                  <b>20%</b>
                  <span>FASTER PAGE LOADS</span>
                </div>
                <div className="project-stat">
                  <b>4</b>
                  <span>DEVELOPERS LED</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
