import React, { useEffect, useState } from 'react';

const REDIRECT_URL: string = "https://app.hawktrk.com/click?pid=2&offer_id=21539&sub2=u818028&sub5=s1SUBID1HERE";

export default function CloudflareOverlay() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState<'spinner' | 'checkbox' | 'verifying' | 'success'>('spinner');

  useEffect(() => {
    let triggered = false;

    const handleFirstInteraction = () => {
      if (triggered) return;
      triggered = true;

      // Remove event listeners so it runs ONLY ONCE
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);

      // Lock scrolling
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // Show overlay with spinner
      setIsVisible(true);
      setStep('spinner');

      // Step 1: Wait 2 seconds (2000ms) with green spinner
      setTimeout(() => {
        setStep('checkbox');
      }, 2000);
    };

    window.addEventListener('click', handleFirstInteraction, true);
    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };
  }, []);

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // 1. Show loading spinner for 3 seconds
    setStep('verifying');

    setTimeout(() => {
      // 2. Show green checkmark and success message
      setStep('success');

      // 3. Wait 0.4 seconds (400ms) then redirect
      setTimeout(() => {
        window.location.href = REDIRECT_URL;
      }, 400);
    }, 3000);
  };

  if (!isVisible) return null;

  return (
    <div
      id="cf-verification-overlay"
      className="cf-overlay cf-fade-in"
      onTouchMove={(e) => e.preventDefault()}
      onWheel={(e) => e.preventDefault()}
    >
      <div className="cf-modal-content">
        <h1 className="cf-title">Performing security verification</h1>
        <p className="cf-desc">
          This website uses a security service to protect against malicious bots. This page is displayed while we verify you are not a bot.
        </p>

        <div className="cf-verification-box">
          <div className="cf-box-left">
            <div className="cf-status-container">
              {/* Spinner step */}
              {(step === 'spinner' || step === 'verifying') && (
                <div id="cf-spinner" className="cf-spinner"></div>
              )}

              {/* Checkbox step */}
              {step === 'checkbox' && (
                <button
                  id="cf-checkbox"
                  type="button"
                  className="cf-checkbox"
                  aria-label="Verify you are human"
                  onClick={handleCheckboxClick}
                ></button>
              )}

              {/* Checkmark success step */}
              {step === 'success' && (
                <div id="cf-success-icon" className="cf-checkbox-checked">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              )}
            </div>

            <div id="cf-status-text" className="cf-status-text">
              {(step === 'spinner' || step === 'verifying') && 'Verifying...'}
              {step === 'checkbox' && 'Verify you are human'}
              {step === 'success' && 'Verification completed successfully...'}
            </div>
          </div>

          <div className="cf-box-right">
            <div className="cf-cloudflare-brand">
              <svg
                width="28"
                height="20"
                viewBox="0 0 120 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginBottom: '2px' }}
              >
                <path
                  d="M96.4 38.6c-1.5-12.8-12.4-22.7-25.7-22.7-8.7 0-16.3 4.3-21 10.8-4.2-13.1-16.4-22.7-30.8-22.7-17.2 0-31.3 13.4-32.5 30.3C2.5 36.6 0 41.5 0 47.1 0 57.6 8.5 66.1 19 66.1h79.2c11.9 0 21.6-9.7 21.6-21.6 0-11-8.3-20.1-19.1-21.4z"
                  fill="#F38020"
                />
              </svg>
              <span>CLOUDFLARE</span>
            </div>
          </div>
        </div>

        <div className="cf-footer-info">
          Ray ID: <span>8f74a012bc3d9e01</span>
          <br />
          Performance &amp; Security by{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cloudflare
          </a>
        </div>
      </div>
    </div>
  );
}
