import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h2 className="footer-logo">Teknolojik Yemekler</h2>
          <div className="contact-info">
            <div className="contact-item">
              <img src="/assets/iteration-2/footer/icons/icon-1.png" alt="Location" />
              <span>341 Londonderry Road,<br />Istanbul Türkiye</span>
            </div>
            <div className="contact-item">
              <img src="/assets/iteration-2/footer/icons/icon-2.png" alt="Email" />
              <span>aciktim@teknolojikyemekler.com</span>
            </div>
            <div className="contact-item">
              <img src="/assets/iteration-2/footer/icons/icon-3.png" alt="Phone" />
              <span>+90 216 123 45 67</span>
            </div>
          </div>
        </div>
        <div className="footer-center">
          <h3 className="footer-section-title">Hot Menu</h3>
          <ul className="footer-menu">
            <li>Terminal Pizza</li>
            <li>5 Kişilik Hackathlon Pizza</li>
            <li>useEffect Tavuklu Pizza</li>
            <li>Beyaz Console Frosty</li>
            <li>Testler Geçti Mutlu Burger</li>
            <li>Position Absolute Acı Burger</li>
          </ul>
        </div>
        <div className="footer-right">
          <h3 className="footer-section-title">Instagram</h3>
          <div className="instagram-grid">
            <div className="instagram-row">
              <img src="/assets/iteration-2/footer/insta/li-0.png" alt="Instagram Post 1" className="instagram-image" />
              <img src="/assets/iteration-2/footer/insta/li-1.png" alt="Instagram Post 2" className="instagram-image" />
              <img src="/assets/iteration-2/footer/insta/li-2.png" alt="Instagram Post 3" className="instagram-image" />
            </div>
            <div className="instagram-row">
              <img src="/assets/iteration-2/footer/insta/li-3.png" alt="Instagram Post 4" className="instagram-image" />
              <img src="/assets/iteration-2/footer/insta/li-4.png" alt="Instagram Post 5" className="instagram-image" />
              <img src="/assets/iteration-2/footer/insta/li-5.png" alt="Instagram Post 6" className="instagram-image" />
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2023 Teknolojik Yemekler.</p>
        <div className="social-icon">
          <img src="/assets/iteration-2/footer/logo-footer.svg" alt="Social Media" />
        </div>
      </div>
    </footer>
  )
}

export default Footer