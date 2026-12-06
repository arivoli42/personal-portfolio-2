import { Reveal } from '../components/motion';

export default function Contact() {
  return (
    <>
      <div className="page-inner">
        <div className="wrap">
          <Reveal i={0} className="contact">
            <div className="eyebrow">Get in touch</div>
            <h2 id="contact">
              Let's build something
              <br />
              worth measuring.
            </h2>
            <a className="contact-email" href="mailto:arivoli42@gmail.com">arivoli42@gmail.com</a>
            <div className="contact-links">
              <a href="tel:+917530054044">+91 7530054044</a>
              <a href="https://www.linkedin.com/in/arivoli-sankar-5345a52a1/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="https://github.com/arivoli42" target="_blank" rel="noopener">GitHub</a>
              <span>Coimbatore, TN</span>
            </div>
          </Reveal>
          <div className="page-footer-credit">© 2026 Arivoli S — Built with React, Node.js, and a habit of checking the numbers.</div>
        </div>
      </div>
    </>
  );
}
