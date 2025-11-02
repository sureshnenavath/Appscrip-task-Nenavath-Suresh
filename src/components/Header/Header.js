import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={styles.header}>
      
      <div className={styles.topBanner}>
        <div className={styles.topInner}>
          <svg className={styles.topIcon} width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="6" height="6" fill="currentColor" />
            <rect x="14" y="4" width="6" height="6" fill="currentColor" />
            <rect x="4" y="14" width="6" height="6" fill="currentColor" />
            <rect x="14" y="14" width="6" height="6" fill="currentColor" />
          </svg>
          <span className={styles.topText}>Lorem ipsum dolor</span>
        </div>
      </div>

      
      <div className={styles.mainHeader}>
        <div className="container">
          <div className={styles.headerContent}>
            <div className={styles.leftControls}>
              
              <button
                className={styles.mobileMenuButton}
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                )}
              </button>

              
              <div className={styles.logoIcon}>
                <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                  <rect x="8" y="8" width="6" height="6" fill="currentColor"/>
                  <rect x="18" y="8" width="6" height="6" fill="currentColor"/>
                  <rect x="8" y="18" width="6" height="6" fill="currentColor"/>
                  <rect x="18" y="18" width="6" height="6" fill="currentColor"/>
                </svg>
              </div>
            </div>

            
            <h1 className={styles.logo}>
              <a href="/" aria-label="mettā muse home">LOGO</a>
            </h1>

            
            <div className={styles.headerIcons}>
              <button aria-label="Search" className={styles.iconButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>
              <button aria-label="Wishlist" className={styles.iconButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              <button aria-label="Shopping bag" className={styles.iconButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </button>
              <button aria-label="User account" className={styles.iconButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </button>
              <div className={styles.languageSelector}>
                <span>ENG</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4 6l4 4 4-4H4z"/>
                </svg>
              </div>
            </div>
          </div>

          
          <nav className={styles.desktopNav} aria-label="Main navigation">
            <ul>
              <li><a href="#shop">SHOP</a></li>
              <li><a href="#skills">SKILLS</a></li>
              <li><a href="#stories">STORIES</a></li>
              <li><a href="#about">ABOUT</a></li>
              <li><a href="#contact">CONTACT US</a></li>
            </ul>
          </nav>
        </div>

        
        {isMobileMenuOpen && (
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            <ul>
              <li><a href="#shop" onClick={toggleMobileMenu}>SHOP</a></li>
              <li><a href="#skills" onClick={toggleMobileMenu}>SKILLS</a></li>
              <li><a href="#stories" onClick={toggleMobileMenu}>STORIES</a></li>
              <li><a href="#about" onClick={toggleMobileMenu}>ABOUT</a></li>
              <li><a href="#contact" onClick={toggleMobileMenu}>CONTACT US</a></li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}