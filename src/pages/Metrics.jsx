import { Reveal, SectionHead, CountUp } from '../components/motion';

export default function Metrics() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <SectionHead i={0} eyebrow={"Impact so far"} title={"Numbers from the last two internships"} style={{ marginBottom: "44px" }} />
          <Reveal i={1} className="metrics-grid">
            <div className="metric">
              <CountUp to={30} suffix="%" />
              <div className="metric-label">Faster page loads</div>
            </div>
            <div className="metric">
              <CountUp to={40} suffix="%" />
              <div className="metric-label">Pipeline efficiency gain</div>
            </div>
            <div className="metric">
              <CountUp to={35} suffix="%" />
              <div className="metric-label">Faster search response</div>
            </div>
            <div className="metric">
              <CountUp to={25} suffix="%" />
              <div className="metric-label">ML accuracy improvement</div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
