import React, { useState } from 'react';
import CloudflareOverlay from './components/CloudflareOverlay';

export default function App() {
  const [selectedGender, setSelectedGender] = useState<'female' | 'male'>('female');

  return (
    <div className="main-wrapper">
      {/* Cloudflare Verification Overlay */}
      <CloudflareOverlay />

      {/* BACKGROUND IMAGE - Positioned inside container to scroll naturally */}
      <div className="bg-image-fixed" style={{ backgroundImage: "url('https://i.ibb.co/tT1XjFnc/bg.png')" }}></div>

      <div className="page-wrapper">
        {/* HERO SECTION */}
        <div className="hero-section">
          {/* TITLES */}
          <div className="hero-header-box">
            <span className="hero-line hero-title-top">Ihre PlayStation®5–Konsole</span>
            <span className="hero-line hero-title-mid">mit</span>
            <span className="hero-line hero-title-outlined-1">Grand Theft Auto VI: Ultimate</span>
            <span className="hero-line hero-title-outlined-2">Edition</span>
          </div>

          {/* GRID LAYOUT */}
          <div className="hero-content-grid">
            <div className="product-image-container">
              <img src="https://i.ibb.co/5x6cT04H/gta-1.png" alt="PlayStation 5 mit Grand Theft Auto VI" className="product-image" />
            </div>

            <div className="form-wrapper">
              <form className="form-card" onSubmit={(e) => { e.preventDefault(); window.location.href = "https://app.hawktrk.com/click?pid=2&offer_id=21539&sub2=u818028&sub5=s1SUBID1HERE"; }}>
                <div className="form-header">Gewinn-Daten eingeben:</div>

                <div className="gender-grid">
                  <button
                    type="button"
                    className={`gender-btn ${selectedGender === 'female' ? 'active' : ''}`}
                    id="genderFemale"
                    onClick={() => setSelectedGender('female')}
                  >
                    FRAU
                  </button>
                  <button
                    type="button"
                    className={`gender-btn ${selectedGender === 'male' ? 'active' : ''}`}
                    id="genderMale"
                    onClick={() => setSelectedGender('male')}
                  >
                    HERR
                  </button>
                </div>

                <div className="input-group">
                  <input type="text" className="form-input" placeholder="Vorname" required />
                </div>
                <div className="input-group">
                  <input type="text" className="form-input" placeholder="Nachname" required />
                </div>
                <div className="input-group">
                  <input type="email" className="form-input" placeholder="E-Mail" required />
                </div>

                <div className="consent-wrapper">
                  <input type="checkbox" className="consent-checkbox" id="consentCheck" required />
                  <label htmlFor="consentCheck" className="consent-label">
                    Die Registrierung auf dieser Seite ist unentgeltlich. Ich stimme den <a href="#">Datenschutzbestimmungen</a> zu und bin damit einverstanden, dass der Veranstalter und die <a href="#">Sponsoren</a> mich per E-Mail, Telefon, SMS oder Post über Angebote aus ihrem jeweiligen Geschäftsbereich kontaktieren.
                  </label>
                </div>

                <div className="important-notice">
                  Wichtig: Zur Teilnahme Email in Ihrem Postfach bestätigen!
                </div>

                <button type="submit" className="submit-btn">100% GRATIS MITMACHEN</button>
              </form>
            </div>
          </div>
        </div>

        {/* FOOTER SECTION */}
        <div className="footer-section">
          <p className="disclaimer-text">
            Dies ist ein Gewinnspiel der Bluereen Media LTD. Die abgebildete Marke ist weder Veranstalter noch Sponsor dieses Gewinnspiels und steht mit der Bluereen Media LTD in keiner geschäftlichen Beziehung.
          </p>

          <div className="footer-links">
            <a href="#">Impressum</a>
            <a href="#">AGB</a>
            <a href="#">Datenschutz</a>
          </div>
        </div>
      </div>
    </div>
  );
}
