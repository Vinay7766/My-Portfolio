import React from 'react';
import { Mail } from 'lucide-react';

const Footer = ({ contact }) => {
  const socialLinks = [
    {
      label: 'Email',
      icon: <Mail size={20} aria-hidden="true" />,
      href: contact?.email ? `mailto:${contact.email}` : null,
    },
    {
      label: 'GitHub',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ),
      href: contact?.github || null,
    },
    {
      label: 'LinkedIn',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      href: contact?.linkedin || null,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <footer id="footer-data" className="site-footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-inner">
        <p className="footer-quote">
          Every project starts with a story. I turn those stories into digital experiences that feel effortless and expressive.
        </p>

        <div className="footer-socials">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.label === 'Email' ? undefined : '_blank'}
              rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
              aria-label={social.label}
              className="footer-social-link"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="footer-copy-wrap">
          <p className="footer-copy">
            © {new Date().getFullYear()} Vinay Kalangi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
