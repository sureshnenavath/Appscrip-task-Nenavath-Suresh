import { useState } from 'react';
import styles from './Footer.module.css';

const icons = [
  { src: '/images/payment-icons/gpay.svg', alt: 'G Pay' },
  { src: '/images/payment-icons/mastercard.svg', alt: 'Mastercard' },
  { src: '/images/payment-icons/paypal.svg', alt: 'PayPal' },
  { src: '/images/payment-icons/amex.svg', alt: 'Amex' },
  { src: '/images/payment-icons/applepay.png', alt: 'Apple Pay' },
  { src: '/images/payment-icons/shoppay.svg', alt: 'Shop Pay' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [expandedSection, setExpandedSection] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    console.log('Subscribe email:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <footer className={styles.footer}>
      
      <div className={styles.newsletterSection}>
        <div className="container">
          <div className={styles.newsletterGrid}>
            
            <div className={styles.newsletterLeft}>
              <h2 className={styles.newsletterTitle}>BE THE FIRST TO KNOW</h2>
              <p className={styles.newsletterText}>
                Sign up for updates from mettā muse.
              </p>
              <form onSubmit={handleSubscribe} className={styles.subscribeForm}>
                <input
                  type="email"
                  placeholder="Enter your e-mail..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.emailInput}
                  required
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className={styles.subscribeButton}>
                  SUBSCRIBE
                </button>
              </form>
            </div>

            
            <div className={styles.newsletterRight}>
              <div className={styles.contactSection}>
                <h3 className={styles.contactTitle}>CONTACT US</h3>
                <p className={styles.contactInfo}>
                  <a href="tel:+442211335360" className={styles.contactLink}>
                    +44 221 133 5360
                  </a>
                </p>
                <p className={styles.contactInfo}>
                  <a href="mailto:customercare@mettamuse.com" className={styles.contactLink}>
                    customercare@mettamuse.com
                  </a>
                </p>
              </div>

              <div className={styles.currencySection}>
                <h3 className={styles.currencyTitle}>CURRENCY</h3>
                <div className={styles.currencySelector}>
                  <div className={styles.flagIcon}>
                    <span role="img" aria-label="US Flag">🇺🇸</span>
                  </div>
                  <span>• USD</span>
                </div>
                <p className={styles.currencyNote}>
                  Transactions will be completed in Euros and a currency reference is available on hover.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className={styles.footerLinks}>
        <div className="container">
          <div className={styles.footerGrid}>
            
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>mettā muse</h4>
              <nav aria-label="Company links">
                <ul className={styles.footerList}>
                  <li><a href="#about" className={styles.footerLink}>About Us</a></li>
                  <li><a href="#stories" className={styles.footerLink}>Stories</a></li>
                  <li><a href="#artisans" className={styles.footerLink}>Artisans</a></li>
                  <li><a href="#boutiques" className={styles.footerLink}>Boutiques</a></li>
                  <li><a href="#contact" className={styles.footerLink}>Contact Us</a></li>
                  <li><a href="#compliance" className={styles.footerLink}>EU Compliances Docs</a></li>
                </ul>
              </nav>
            </div>

            
            <div className={styles.footerAccordion}>
              <button
                onClick={() => toggleSection('metta')}
                className={styles.accordionButton}
                aria-expanded={expandedSection === 'metta'}
                aria-controls="metta-links"
              >
                <span>mettā muse</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`${styles.chevron} ${expandedSection === 'metta' ? styles.chevronUp : ''}`}
                >
                  <path d="M5 7.5l5 5 5-5H5z"/>
                </svg>
              </button>
              {expandedSection === 'metta' && (
                <div id="metta-links">
                  <nav aria-label="Company links">
                    <ul className={styles.footerList}>
                      <li><a href="#about" className={styles.footerLink}>About Us</a></li>
                      <li><a href="#stories" className={styles.footerLink}>Stories</a></li>
                      <li><a href="#artisans" className={styles.footerLink}>Artisans</a></li>
                      <li><a href="#boutiques" className={styles.footerLink}>Boutiques</a></li>
                      <li><a href="#contact" className={styles.footerLink}>Contact Us</a></li>
                      <li><a href="#compliance" className={styles.footerLink}>EU Compliances Docs</a></li>
                    </ul>
                  </nav>
                </div>
              )}
            </div>

            
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>QUICK LINKS</h4>
              <nav aria-label="Quick links">
                <ul className={styles.footerList}>
                  <li><a href="#orders" className={styles.footerLink}>Orders & Shipping</a></li>
                  <li><a href="#seller" className={styles.footerLink}>Join/Login as a Seller</a></li>
                  <li><a href="#payment" className={styles.footerLink}>Payment & Pricing</a></li>
                  <li><a href="#returns" className={styles.footerLink}>Return & Refunds</a></li>
                  <li><a href="#faqs" className={styles.footerLink}>FAQs</a></li>
                  <li><a href="#privacy" className={styles.footerLink}>Privacy Policy</a></li>
                  <li><a href="#terms" className={styles.footerLink}>Terms & Conditions</a></li>
                </ul>
              </nav>
            </div>

            
            <div className={styles.footerAccordion}>
              <button
                onClick={() => toggleSection('quick')}
                className={styles.accordionButton}
                aria-expanded={expandedSection === 'quick'}
                aria-controls="quick-links"
              >
                <span>QUICK LINKS</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`${styles.chevron} ${expandedSection === 'quick' ? styles.chevronUp : ''}`}
                >
                  <path d="M5 7.5l5 5 5-5H5z"/>
                </svg>
              </button>
              {expandedSection === 'quick' && (
                <div id="quick-links">
                  <nav aria-label="Quick links">
                    <ul className={styles.footerList}>
                      <li><a href="#orders" className={styles.footerLink}>Orders & Shipping</a></li>
                      <li><a href="#seller" className={styles.footerLink}>Join/Login as a Seller</a></li>
                      <li><a href="#payment" className={styles.footerLink}>Payment & Pricing</a></li>
                      <li><a href="#returns" className={styles.footerLink}>Return & Refunds</a></li>
                      <li><a href="#faqs" className={styles.footerLink}>FAQs</a></li>
                      <li><a href="#privacy" className={styles.footerLink}>Privacy Policy</a></li>
                      <li><a href="#terms" className={styles.footerLink}>Terms & Conditions</a></li>
                    </ul>
                  </nav>
                </div>
              )}
            </div>

            
            <div className={styles.footerColumn}>
              <div className={styles.socialSection}>
                <h4 className={styles.footerColumnTitleDesktop}>FOLLOW US</h4>
                
                <div className={styles.socialLinks}>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram" 
                    className={styles.socialIcon}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Follow us on LinkedIn" 
                    className={styles.socialIcon}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>

                <h4 className={styles.paymentsTitle}>mettā muse ACCEPTS</h4>
                <div className={styles.paymentMethods}>
                  {icons.map((i) => (
                    <div key={i.src} className={styles.paymentBadge} title={i.alt}>
                      <img src={i.src} alt={i.alt} className={styles.paymentImg} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            
            <div className={styles.footerAccordion}>
              <button
                onClick={() => toggleSection('follow')}
                className={styles.accordionButton}
                aria-expanded={expandedSection === 'follow'}
                aria-controls="follow-links"
              >
                <span>FOLLOW US</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`${styles.chevron} ${expandedSection === 'follow' ? styles.chevronUp : ''}`}
                >
                  <path d="M5 7.5l5 5 5-5H5z"/>
                </svg>
              </button>
              {expandedSection === 'follow' && (
                <div id="follow-links" className={styles.socialSection}>
                  <div className={styles.socialLinks}>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="Follow us on Instagram" 
                      className={styles.socialIcon}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>
                    <a 
                      href="https://linkedin.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="Follow us on LinkedIn" 
                      className={styles.socialIcon}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </a>
                  </div>

                  
                </div>
              )}
            </div>
          </div>

          
          <div className={styles.mobilePaymentRow}>
            <h4 className={styles.paymentsTitle}>mettā muse ACCEPTS</h4>
            <div className={styles.paymentMethods}>
              {icons.map((i) => (
                <div key={i.src} className={styles.paymentBadge} title={i.alt}>
                  <img src={i.src} alt={i.alt} className={styles.paymentImg} />
                </div>
              ))}
            </div>
          </div>

          
          <div className={styles.copyright}>
            <p>Copyright © 2023 mettamuse. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}