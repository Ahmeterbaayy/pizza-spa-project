import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const OrderPizza = ({ onOrderData }) => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const basePrice = 85.50
  const toppingPrice = 5.00

  const [formData, setFormData] = useState({
    isim: '',
    boyut: 'L',
    hamur: '',
    malzemeler: ['Pepperoni', 'Sosis', 'Mısır', 'Jalepeno', 'Ananas'],
    ozel: '',
    adet: 1
  })

  const [errors, setErrors] = useState({})

  const malzemeler = [
    'Pepperoni', 'Sosis', 'Kanada Jambonu', 'Tavuk Izgara', 'Soğan', 'Domates',
    'Mısır', 'Sucuk', 'Jalepeno', 'Sarımsak', 'Biber', 'Ananas', 'Kabak'
  ]

  const handleMalzemeChange = (malzeme) => {
    const checkedToppings = formData.malzemeler.includes(malzeme)
      ? formData.malzemeler.filter(m => m !== malzeme)
      : [...formData.malzemeler, malzeme]

    if (checkedToppings.length > 10) {
      alert('En fazla 10 malzeme seçebilirsiniz!')
      return
    }

    setFormData(prev => ({
      ...prev,
      malzemeler: checkedToppings
    }))
  }

  const calculatePrice = () => {
    const toppingsTotal = formData.malzemeler.length * toppingPrice
    const totalPerPizza = basePrice + toppingsTotal
    return totalPerPizza * formData.adet
  }

  const calculateToppingsPrice = () => {
    return formData.malzemeler.length * toppingPrice
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Form validasyonları
    const newErrors = {}

    if (!formData.isim || formData.isim.length < 3) {
      newErrors.isim = 'İsim en az 3 karakter olmalıdır'
    }

    if (!formData.hamur) {
      newErrors.hamur = 'Hamur kalınlığı seçmelisiniz'
    }

    if (formData.malzemeler.length < 4) {
      newErrors.malzemeler = 'En az 4 malzeme seçmelisiniz'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)

    try {
      const response = await axios.post('https://reqres.in/api/pizza', formData)
      onOrderData({
        ...formData,
        id: response.data.id || Date.now(),
        createdAt: response.data.createdAt || new Date().toISOString()
      })
      navigate('/success')
    } catch (error) {
      onOrderData({
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      })
      navigate('/success')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="order-pizza-page">
      {/* Header */}
      <header className="order-header">
        <h1 className="order-logo">Teknolojik Yemekler</h1>
      </header>

      <main className="order-main-content">
        {/* Hero Section with Background Only */}
        <section className="order-hero-section">
          <div className="order-hero-background">
            <img src="/assets/iteration-2/pictures/form-banner.png" alt="Background Pattern" />
          </div>
        </section>

        <div className="order-content-wrapper">
          {/* Breadcrumb */}
          <nav className="order-breadcrumb">
            <span className="order-breadcrumb-item">Anasayfa</span>
            <span className="order-breadcrumb-separator">-</span>
            <span className="order-breadcrumb-item">Seçenekler</span>
            <span className="order-breadcrumb-separator">-</span>
            <span className="order-breadcrumb-item order-active">Sipariş Oluştur</span>
          </nav>

          {/* Product Info */}
          <section className="order-product-info">
            <h2 className="order-product-title">Position Absolute Acı Pizza</h2>
            <div className="order-product-details">
              <span className="order-price">85.50₺</span>
              <div className="order-rating">
                <span className="order-rating-score">4.9</span>
                <span className="order-rating-count">(200)</span>
              </div>
            </div>
            <p className="order-product-description">
              Frontend Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak, düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli lezzetli bir yemektir.
            </p>
          </section>

          <form className="order-form" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div className="order-name-section">
              <h3 className="order-form-label">
                İsim <span className="order-required">*</span>
              </h3>
              <input
                type="text"
                name="isim"
                value={formData.isim}
                onChange={(e) => setFormData(prev => ({...prev, isim: e.target.value}))}
                className="order-name-input"
                placeholder="İsminizi girin (en az 3 karakter)"
                minLength={3}
                required
              />
              {errors.isim && <div className="error-message">{errors.isim}</div>}
            </div>

            {/* Size and Dough Selection */}
            <div className="order-form-row">
              <div className="order-size-selection">
                <h3 className="order-form-label">
                  Boyut Seç <span className="order-required">*</span>
                </h3>
                <div className="order-size-options">
                  {['S', 'M', 'L'].map(size => (
                    <label key={size} className="order-size-option">
                      <input
                        type="radio"
                        name="size"
                        value={size}
                        checked={formData.boyut === size}
                        onChange={(e) => setFormData(prev => ({...prev, boyut: e.target.value}))}
                      />
                      <span className={`order-size-button ${formData.boyut === size ? 'selected' : ''}`}>
                        {size}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="order-dough-selection">
                <h3 className="order-form-label">
                  Hamur Seç <span className="order-required">*</span>
                </h3>
                <div className="order-select-wrapper">
                  <select
                    name="hamur"
                    value={formData.hamur}
                    onChange={(e) => setFormData(prev => ({...prev, hamur: e.target.value}))}
                    className="order-dough-select"
                  >
                    <option value="">--Hamur Kalınlığı Seç--</option>
                    <option value="İnce">İnce Hamur</option>
                    <option value="Orta">Orta Hamur</option>
                    <option value="Kalın">Kalın Hamur</option>
                  </select>
                </div>
                {errors.hamur && <div className="error-message">{errors.hamur}</div>}
              </div>
            </div>

            {/* Toppings Section */}
            <div className="order-toppings-section">
              <h3 className="order-form-label">Ek Malzemeler</h3>
              <p className="order-toppings-info">En az 4, en fazla 10 malzeme seçebilirsiniz. 5₺</p>
              {formData.malzemeler.length > 10 && (
                <div className="error-message">En fazla 10 malzeme seçebilirsiniz</div>
              )}
              {errors.malzemeler && <div className="error-message">{errors.malzemeler}</div>}
              <p className="malzeme-sayaci">Seçilen malzeme sayısı: {formData.malzemeler.length}</p>

              <div className="order-toppings-grid">
                {malzemeler.map(malzeme => (
                  <label key={malzeme} className="order-topping-item">
                    <input
                      type="checkbox"
                      checked={formData.malzemeler.includes(malzeme)}
                      onChange={() => handleMalzemeChange(malzeme)}
                    />
                    <span className={`order-checkbox-custom ${formData.malzemeler.includes(malzeme) ? 'checked' : ''}`}>
                      {formData.malzemeler.includes(malzeme) ? '✓' : ''}
                    </span>
                    <span className="order-topping-name">{malzeme}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Order Note */}
            <div className="order-note">
              <h3 className="order-form-label">Sipariş Notu</h3>
              <textarea
                name="ozel"
                value={formData.ozel}
                onChange={(e) => setFormData(prev => ({...prev, ozel: e.target.value}))}
                className="order-note-input"
                placeholder="Siparişine eklemek istediğin bir not var mı?"
              />
            </div>

            {/* Order Summary Section */}
            <div className="order-summary-section">
              <div className="order-quantity-controls">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({...prev, adet: Math.max(1, prev.adet - 1)}))}
                  className="order-quantity-btn"
                >
                  -
                </button>
                <input
                  type="number"
                  value={formData.adet}
                  min="1"
                  readOnly
                  className="order-quantity-input"
                />
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({...prev, adet: prev.adet + 1}))}
                  className="order-quantity-btn"
                >
                  +
                </button>
              </div>

              <div className="order-summary">
                <h3 className="order-summary-title">Sipariş Toplamı</h3>
                <div className="order-summary-row">
                  <span className="order-summary-label">Seçimler</span>
                  <span className="order-summary-value">
                    {calculateToppingsPrice().toFixed(2)}₺
                  </span>
                </div>
                <div className="order-summary-row order-total">
                  <span className="order-summary-label">Toplam</span>
                  <span className="order-summary-value">
                    {calculatePrice().toFixed(2)}₺
                  </span>
                </div>
                <button
                  type="submit"
                  className="order-button submit-button"
                  disabled={!formData.isim || formData.isim.length < 3 || !formData.hamur || formData.malzemeler.length < 4 || formData.malzemeler.length > 10 || isSubmitting}
                >
                  {isSubmitting ? 'Sipariş Veriliyor...' : 'SİPARİŞ VER'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default OrderPizza