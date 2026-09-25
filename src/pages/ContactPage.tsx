import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';
import ScrollReveal from '../components/shared/ScrollReveal';
import './ContactPage.css';

// Crisp SVG Icons for Social & Academic Platforms
const SocialPlatformIcon = ({ platform }: { platform: string }) => {
  switch (platform) {
    case 'Email':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'Google Scholar':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4 3.16V18h3v-3.79l5 3.95 5-3.95V18h3v-5.34l4-3.16L12 0z" />
        </svg>
      );
    case 'Kaggle':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.825 23.859h-3.26l-5.63-7.51-1.636 1.572v5.938H5.32V.141h2.979v14.49l6.59-7.234h3.766l-6.49 7.027 6.66 9.435z" />
        </svg>
      );
    case 'LeetCode':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.17 5.79a1.374 1.374 0 0 0-.416.974c0 .376.156.721.416.974l5.352 5.352a1.374 1.374 0 0 0 1.948 0 1.374 1.374 0 0 0 0-1.948L9.82 6.764l4.624-4.624a1.374 1.374 0 0 0-.961-2.14zm-4.327 9.873a1.374 1.374 0 0 0-.974.416L.438 18.033a1.374 1.374 0 0 0 0 1.948l5.352 5.352a1.374 1.374 0 0 0 1.948 0l7.744-7.744a1.374 1.374 0 0 0 0-1.948l-5.352-5.352a1.374 1.374 0 0 0-.974-.416zm11.396.104a1.374 1.374 0 0 0-1.948 0l-3.327 3.327a1.374 1.374 0 0 0 1.948 1.948l3.327-3.327a1.374 1.374 0 0 0 0-1.948z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
  }
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/xknlqjzw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        window.location.href = `mailto:${profile.email}?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
        setStatus('success');
      }
    } catch {
      window.location.href = `mailto:${profile.email}?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
      setStatus('success');
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-hero section">
        <div className="container container-narrow">
          <ScrollReveal>
            <div className="contact-header text-center margin-bottom-8">
              <span className="text-label text-accent margin-bottom-2 display-block">Get In Touch</span>
              <h1 className="display-lg text-primary margin-bottom-4">
                Contact & Profiles
              </h1>
              
              {/* Prominent CV Download Link (Requirement 30) */}
              <div className="contact-cv-wrapper margin-bottom-6">
                <a
                  href={profile.cvFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mohammed_Abdul_Rafe_Sajid_CV.pdf"
                  className="btn btn--outline btn--sm"
                >
                  <FileText size={16} />
                  Download Curriculum Vitae (PDF)
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* ── MEDIUM-SIZED CLEAN SOCIAL ICONS (NO EXTERNAL LINK SYMBOLS) ── */}
          <ScrollReveal delay={0.05}>
            <div className="social-icons-bar margin-bottom-10" aria-label="Social profiles and email">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label={link.platform}
                  title={link.platform}
                >
                  <SocialPlatformIcon platform={link.platform} />
                  <span className="social-icon-tooltip">{link.platform}</span>
                </a>
              ))}
            </div>
          </ScrollReveal>

          {/* ── CLEAN FORMSPREE CONTACT FORM ── */}
          <ScrollReveal delay={0.1}>
            <div className="contact-form-card">
              <h2 className="heading-md text-primary margin-bottom-4">Send a Message</h2>

              {status === 'success' ? (
                <div className="contact-form__alert contact-form__alert--success" role="alert">
                  <CheckCircle size={20} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {status === 'error' && (
                    <div className="contact-form__alert contact-form__alert--error" role="alert">
                      <AlertCircle size={20} />
                      <span>An error occurred while sending your message. Please try again.</span>
                    </div>
                  )}

                  <div className="form-group margin-bottom-4">
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group margin-bottom-4">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@domain.com"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group margin-bottom-6">
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message here..."
                      className="form-input form-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn btn--primary btn--full"
                  >
                    <Send size={16} />
                    {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

