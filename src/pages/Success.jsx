import React from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'

const Success = ({ orderData }) => {
  const navigate = useNavigate()

  // Sayfa yüklendiğinde scroll pozisyonunu en üste taşı
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Eğer orderData yoksa anasayfaya yönlendir (kısa bir bekleme süresiyle)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (!orderData) {
        console.log('OrderData bulunamadı, ana sayfaya yönlendiriliyor...')
        navigate('/')
      }
    }, 2000) // 2 saniye bekle

    return () => clearTimeout(timer)
  }, [orderData, navigate])

  if (!orderData) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#CE2829',
        color: '#FFFFFF'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '18px',
            color: '#FFFFFF',
            marginBottom: '10px'
          }}>
            Sipariş bilgileri yükleniyor...
          </div>
          <div style={{
            fontSize: '14px',
            color: '#FDC913'
          }}>
            Lütfen bekleyin
          </div>
        </div>
      </div>
    )
  }

  const calculatePrice = (data) => {
    let basePrice = 85.50
    let extraPrice = (data.malzemeler?.length || 0) * 5
    return (basePrice + extraPrice) * (data.adet || 1)
  }

  const calculateSelections = (data) => {
    return (data.malzemeler?.length || 0) * 5
  }

  return (
    <div style={{
      fontFamily: "'Barlow', sans-serif",
      fontSize: '18px',
      lineHeight: '32.4px',
      fontWeight: '400',
      backgroundColor: '#CE2829',
      color: '#FFFFFF',
      minHeight: '100vh'
    }}>
      <main className="success-main-section" style={{
        width: '100%',
        minHeight: '1080px',
        backgroundColor: '#CE2829',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative'
      }}>
        <header className="success-header" style={{
          textAlign: 'center',
          marginTop: '56px'
        }}>
          <h1 className="success-main-title" style={{
            fontFamily: "'Londrina Solid', cursive",
            fontSize: '50px',
            lineHeight: '50px',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            marginBottom: '70px'
          }}>
            Teknolojik Yemekler
          </h1>

          {/* Mobil görünümde sadece tebrikler mesajı göster */}
          <div className="success-mobile-content" style={{ display: 'none' }}>
            <h2 style={{
              fontFamily: "'Roboto Condensed', sans-serif",
              fontWeight: '600',
              fontSize: '32px',
              lineHeight: '38px',
              textAlign: 'center',
              color: '#FFFFFF',
              marginTop: '40px'
            }}>
              TEBRİKLER!<br />SİPARİŞİNİZ ALINDI!
            </h2>
          </div>

          {/* Desktop görünüm */}
          <div className="success-desktop-content">
            <p className="success-tagline" style={{
              fontFamily: "'Satisfy', cursive",
              fontSize: '32px',
              lineHeight: '44.27px',
              color: '#FDC913',
              marginBottom: '0',
              width: '324px',
              height: '46px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 0 auto'
            }}>
              lezzetin yolda
            </p>
            <h2 className="success-order-status" style={{
              fontFamily: "'Roboto Condensed', sans-serif",
              fontWeight: '300',
              fontSize: '86px',
              lineHeight: '92px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              width: '586.67px',
              height: '195px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto'
            }}>
              SİPARİŞ Alındı
            </h2>
            <div className="success-divider-line" style={{
              width: '523px',
              height: '3.04px',
              border: '1px solid #FAF7F2',
              margin: '0 auto 25px auto'
            }}></div>
          </div>
        </header>

        <section className="success-order-details success-desktop-content" style={{
          textAlign: 'center',
          marginTop: '25px'
        }}>
          <h3 className="success-pizza-name" style={{
            fontWeight: '600',
            fontSize: '22px',
            lineHeight: '29.44px',
            color: '#FFFFFF',
            marginBottom: '21px',
            height: '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            Position Absolute Acı Pizza
          </h3>

          <div className="success-order-info" style={{
            textAlign: 'left',
            marginBottom: '30px',
            width: '575px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            <p className="success-order-item" style={{
              fontWeight: '600',
              fontSize: '16px',
              lineHeight: '24.76px',
              color: '#FFFFFF',
              marginBottom: '12px'
            }}>
              Boyut: <span className="success-highlight" style={{color: '#FFFFFF'}}>{orderData.boyut}</span> <span className="success-required" style={{color: '#D80027'}}>*</span>
            </p>
            <p className="success-order-item" style={{
              fontWeight: '600',
              fontSize: '16px',
              lineHeight: '24.76px',
              color: '#FFFFFF',
              marginBottom: '12px'
            }}>
              Hamur: <span className="success-highlight" style={{color: '#FFFFFF'}}>{orderData.hamur}</span> <span className="success-required" style={{color: '#D80027'}}>*</span>
            </p>
            <p className="success-order-item" style={{
              fontWeight: '600',
              fontSize: '16px',
              lineHeight: '24.76px',
              color: '#FFFFFF',
              marginBottom: '0',
              height: '77px',
              display: 'flex',
              alignItems: 'flex-start'
            }}>
              Ek Malzemeler: <span className="success-highlight" style={{color: '#FFFFFF'}}>{orderData.malzemeler && orderData.malzemeler.length > 0 ? orderData.malzemeler.join(', ') : 'Yok'}</span><span className="success-required" style={{color: '#D80027'}}>*</span>
            </p>
          </div>

          <div className="success-order-summary" style={{
            backgroundColor: 'transparent',
            border: '1px solid #FAF7F2',
            borderRadius: '6px',
            padding: '42px 49px',
            width: '350px',
            height: '197px',
            margin: '0 auto',
            textAlign: 'left'
          }}>
            <h4 className="success-summary-title" style={{
              fontWeight: '600',
              fontSize: '20px',
              lineHeight: '24.76px',
              color: '#FFFFFF',
              marginBottom: '22px',
              height: '25px',
              display: 'flex',
              alignItems: 'center'
            }}>
              Sipariş Toplamı
            </h4>
            <div className="success-summary-row" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
              height: '25px'
            }}>
              <span className="success-summary-label" style={{
                fontWeight: '600',
                fontSize: '20px',
                lineHeight: '24.76px',
                color: '#FFFFFF',
                width: '154px'
              }}>
                Seçimler
              </span>
              <span className="success-summary-price" style={{
                fontWeight: '600',
                fontSize: '20px',
                lineHeight: '24.76px',
                color: '#FFFFFF',
                textAlign: 'right',
                width: '73px'
              }}>
                {calculateSelections(orderData).toFixed(2)}₺
              </span>
            </div>
            <div className="success-summary-row success-total" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0',
              height: '25px'
            }}>
              <span className="success-summary-label" style={{
                fontWeight: '600',
                fontSize: '20px',
                lineHeight: '24.76px',
                color: '#FFFFFF',
                width: '154px'
              }}>
                Toplam
              </span>
              <span className="success-summary-price" style={{
                fontWeight: '600',
                fontSize: '20px',
                lineHeight: '24.76px',
                color: '#FFFFFF',
                textAlign: 'right',
                width: '73px'
              }}>
                {calculatePrice(orderData).toFixed(2)}₺
              </span>
            </div>
          </div>
        </section>
      </main>

      <div className="success-desktop-content">
        <Footer />
      </div>
    </div>
  )
}

export default Success