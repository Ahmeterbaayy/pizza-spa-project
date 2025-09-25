import React from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'

const Home = () => {
  const navigate = useNavigate()

  const handleOrderClick = () => {
    navigate('/order-pizza')
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="/assets/iteration-1/home-banner.png" alt="Background" className="hero-bg-image" />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Teknolojik Yemekler</h1>
          <div className="hero-text-group">
            <p className="hero-subtitle">fırsatı kaçırma</p>
            <h2 className="hero-main-text">KOD ACIKTIRIR<br />Pizza, DOYURUR</h2>
          </div>
          <button className="cta-button" onClick={handleOrderClick}>
            ACIKTIM
          </button>
        </div>
      </section>

      {/* Navigation Menu */}
      <section className="nav-menu">
        <nav className="menu-categories">
          <div className="category-item">
            <img src="/assets/iteration-2/icons/1.svg" alt="Korean Food" />
            <span>YENİ! Kore</span>
          </div>
          <div className="category-item">
            <img src="/assets/iteration-2/icons/2.svg" alt="Pizza" />
            <span>Pizza</span>
          </div>
          <div className="category-item">
            <img src="/assets/iteration-2/icons/3.svg" alt="Burger" />
            <span>Burger</span>
          </div>
          <div className="category-item">
            <img src="/assets/iteration-2/icons/4.svg" alt="French Fries" />
            <span>Kızartmalar</span>
          </div>
          <div className="category-item">
            <img src="/assets/iteration-2/icons/5.svg" alt="Fast Food" />
            <span>Fast food</span>
          </div>
          <div className="category-item">
            <img src="/assets/iteration-2/icons/6.svg" alt="Soft Drinks" />
            <span>Gazlı İçecek</span>
          </div>
        </nav>
      </section>

      {/* Featured Items */}
      <section className="featured-items">
        <div className="featured-container">
          <div className="featured-card large-card">
            <img src="/assets/iteration-2/cta/kart-1.png" alt="Special Pizza" className="featured-image" />
            <div className="featured-content">
              <h3 className="featured-title">Özel Lezzetus</h3>
              <p className="featured-description">Position:Absolute Acı Burger</p>
              <button className="order-button" onClick={handleOrderClick}>
                SİPARİŞ VER
              </button>
            </div>
          </div>
          <div className="featured-cards-right">
            <div className="featured-card small-card dark">
              <div className="card-content" style={{backgroundImage: "url('/assets/iteration-2/cta/kart-2.png')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <h3 className="card-title">Hackathlon Burger Menü</h3>
                <button className="order-button" onClick={handleOrderClick}>
                  SİPARİŞ VER
                </button>
              </div>
            </div>
            <div className="featured-card small-card light">
              <div className="card-content">
                <h3 className="card-title">
                  <span className="red-text">Çoooook</span> hızlı npm gibi kurye
                </h3>
                <button className="order-button" onClick={handleOrderClick}>
                  SİPARİŞ VER
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="menu-header">
          <p className="menu-subtitle">en çok paketlenen menüler</p>
          <h2 className="menu-title">Acıktıran Kodlara Doyuran Lezzetler</h2>
        </div>
        <div className="menu-tabs">
          <button className="tab-button">
            <img src="/assets/iteration-2/icons/1.svg" alt="Ramen" />
            <span>Ramen</span>
          </button>
          <button className="tab-button active">
            <img src="/assets/iteration-2/icons/2.svg" alt="Pizza" />
            <span>Pizza</span>
          </button>
          <button className="tab-button">
            <img src="/assets/iteration-2/icons/3.svg" alt="Burger" />
            <span>Burger</span>
          </button>
          <button className="tab-button">
            <img src="/assets/iteration-2/icons/4.svg" alt="French Fries" />
            <span>French fries</span>
          </button>
          <button className="tab-button">
            <img src="/assets/iteration-2/icons/5.svg" alt="Fast Food" />
            <span>Fast food</span>
          </button>
          <button className="tab-button">
            <img src="/assets/iteration-2/icons/6.svg" alt="Soft Drinks" />
            <span>Soft drinks</span>
          </button>
        </div>
        <div className="menu-items">
          <div className="menu-item">
            <img src="/assets/iteration-2/pictures/food-1.png" alt="Terminal Pizza" className="menu-item-image" />
            <div className="menu-item-info">
              <h3 className="menu-item-name">Terminal Pizza</h3>
              <div className="menu-item-details">
                <span className="rating">4.9</span>
                <span className="reviews">(200)</span>
                <span className="price">60₺</span>
              </div>
            </div>
          </div>
          <div className="menu-item">
            <img src="/assets/iteration-2/pictures/food-2.png" alt="Position Absolute Acı Pizza" className="menu-item-image" />
            <div className="menu-item-info">
              <h3 className="menu-item-name">Position Absolute Acı Pizza</h3>
              <div className="menu-item-details">
                <span className="rating">4.9</span>
                <span className="reviews">(200)</span>
                <span className="price">60₺</span>
              </div>
            </div>
          </div>
          <div className="menu-item">
            <img src="/assets/iteration-2/pictures/food-3.png" alt="useEffect Tavuklu Burger" className="menu-item-image" />
            <div className="menu-item-info">
              <h3 className="menu-item-name">useEffect Tavuklu Burger</h3>
              <div className="menu-item-details">
                <span className="rating">4.9</span>
                <span className="reviews">(200)</span>
                <span className="price">60₺</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home