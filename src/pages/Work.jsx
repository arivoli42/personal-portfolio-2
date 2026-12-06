import { Reveal, SectionHead } from '../components/motion';

function ProjectIcon({ children, href }) {
  return (
    <div className="project-icon">
      <div className="project-flip">
        <div className="project-face front">{children}</div>
        <div className="project-face back">
          <a className="project-live" href={href} target="_blank" rel="noopener">
            Live demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <SectionHead i={0} eyebrow={"Selected work"} title={"Four products, four different problems"} />

          <Reveal i={1} className="project">
            <ProjectIcon href="https://vehicle-management-system-omega-ecru.vercel.app/">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </ProjectIcon>
            <div>
              <div className="project-top">
                <h3 className="project-title">Vehicle Management System</h3>
                <div className="project-tags">
                  <span>React.js</span>
                  <span>Node.js</span>
                  <span>SQL</span>
                  <span>REST API</span>
                </div>
              </div>
              <p className="project-desc">{"A full stack vehicle records & service platform managing vehicle records, owner details, and service history, with RESTful CRUD APIs connecting the React frontend to the Node.js backend."}</p>
              <p className="project-desc">Designed a normalized relational database schema for vehicles, users, and service records, enabling efficient search, updates, and reporting through optimized queries.</p>
              <div className="project-stats">
                <div className="project-stat">
                  <b>3</b>
                  <span>RECORD TYPES</span>
                </div>
                <div className="project-stat">
                  <b>CRUD</b>
                  <span>REST APIS</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal i={2} className="project">
            <ProjectIcon href="https://agrigenic-ai.vercel.app/">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                <path d="M12 22s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" />
                <path d="M12 12a3 3 0 100-6 3 3 0 000 6z" />
              </svg>
            </ProjectIcon>
            <div>
              <div className="project-top">
                <h3 className="project-title">Agrigenic</h3>
                <div className="project-tags">
                  <span>Python</span>
                  <span>Machine Learning</span>
                  <span>Web</span>
                </div>
              </div>
              <p className="project-desc">An AI-powered agricultural marketplace connecting farmers and buyers directly, with a Python ML pipeline doing real-time crop classification and dynamic price forecasting inside the marketplace interface.</p>
              <div className="project-stats">
                <div className="project-stat">
                  <b>50+</b>
                  <span>{"FARMERS & BUYERS CONNECTED"}</span>
                </div>
                <div className="project-stat">
                  <b>35%</b>
                  <span>BETTER PREDICTION ACCURACY</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal i={3} className="project">
            <ProjectIcon href="https://task-tracker-tau-jet.vercel.app/login">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                <path d="M9 11l3 3 8-8" />
                <path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h10" />
              </svg>
            </ProjectIcon>
            <div>
              <div className="project-top">
                <h3 className="project-title">Task Tracker</h3>
                <div className="project-tags">
                  <span>React.js</span>
                  <span>Node.js</span>
                  <span>SQL</span>
                  <span>REST API</span>
                </div>
              </div>
              <p className="project-desc">A full stack task management platform with JWT-based authentication, role-based access control, and RESTful CRUD APIs — architected to hold up under real concurrent use, not just a demo.</p>
              <div className="project-stats">
                <div className="project-stat">
                  <b>10+</b>
                  <span>CONCURRENT USERS</span>
                </div>
                <div className="project-stat">
                  <b>30%</b>
                  <span>LESS MANAGEMENT OVERHEAD</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal i={4} className="project">
            <ProjectIcon href="https://your-counselyt-url">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                <path d="M12 3v18M5 8l-3 6a4 4 0 008 0l-3-6M19 8l-3 6a4 4 0 008 0l-3-6M5 8h14" />
              </svg>
            </ProjectIcon>
            <div>
              <div className="project-top">
                <h3 className="project-title">Counselyt</h3>
                <div className="project-tags">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                  <span>MySQL</span>
                </div>
              </div>
              <p className="project-desc">A legal information and research platform built with indexed MySQL queries and caching, so lookups across a wide spread of legal domains stay fast even under concurrent sessions — with a WCAG-compliant, mobile-responsive frontend.</p>
              <div className="project-stats">
                <div className="project-stat">
                  <b>25%</b>
                  <span>FASTER SEARCH RESPONSE</span>
                </div>
                <div className="project-stat">
                  <b>100+</b>
                  <span>RECORDS, 10+ DOMAINS</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}