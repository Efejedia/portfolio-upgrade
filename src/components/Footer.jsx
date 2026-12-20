import { socials } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text"><p>&copy; {new Date().getFullYear()} _Dev Lee Chen. All rights reserved.</p></div>
          <div className="footer-social">
            {socials.map(([name, href]) => <a key={name} href={href} className="social-link" aria-label={name}><i className={`fab fa-${name}`}></i></a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
