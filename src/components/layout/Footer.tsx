import { socialLinks } from '../../data/social';
import ExternalLink from '../shared/ExternalLink';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__name heading-sm">Mohammed Abdul Rafe Sajid</span>
            <span className="footer__role body-xs text-secondary">Undergraduate Researcher · Software Engineer</span>
          </div>

          <div className="footer__social-links">
            {socialLinks.map((link) => (
              <ExternalLink key={link.platform} href={link.url} className="footer__social-link text-caption">
                {link.platform}
              </ExternalLink>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy text-caption text-tertiary">
            © {new Date().getFullYear()} Mohammed Abdul Rafe Sajid. B.E. IT, CBIT · Software Engineer Intern, The Hartford India.
          </span>
        </div>
      </div>
    </footer>
  );
}

