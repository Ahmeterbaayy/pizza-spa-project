describe('Pizza Sipariş Sistemi', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
  })

  it('Ana sayfadan sipariş sayfasına yönlendirme', () => {
    // Ana sayfada ACIKTIM butonuna tıkla
    cy.get('.cta-button').should('contain', 'ACIKTIM').click()
    
    // Sipariş sayfasına yönlendirildiğini kontrol et
    cy.url().should('include', '/order-pizza')
    cy.get('.order-product-title').should('contain', 'Position Absolute Acı Pizza')
  })

  it('İsim inputuna metin girme testi', () => {
    // Sipariş sayfasına git
    cy.visit('http://localhost:5173/order-pizza')
    
    // İsim inputunu bul ve metin gir
    cy.get('input[name="isim"]').type('Ahmet Farukkopac')
    
    // Girilen metnin doğru olduğunu kontrol et
    cy.get('input[name="isim"]').should('have.value', 'Ahmet Farukkopac')
  })

  it('Birden fazla malzeme seçebilme testi', () => {
    // Sipariş sayfasına git
    cy.visit('http://localhost:5173/order-pizza')
    
    // Varsayılan olarak 5 malzeme seçili olmalı (Pepperoni, Sosis, Mısır, Jalepeno, Ananas)
    cy.get('.order-topping-item input:checked').should('have.length', 5)
    
    // Ek malzeme seç - Kanada Jambonu
    cy.get('.order-topping-item').contains('Kanada Jambonu').click()
    
    // Şimdi 6 malzeme seçili olmalı
    cy.get('.order-topping-item input:checked').should('have.length', 6)
    
    // Başka bir malzeme daha seç - Tavuk Izgara
    cy.get('.order-topping-item').contains('Tavuk Izgara').click()
    
    // Şimdi 7 malzeme seçili olmalı
    cy.get('.order-topping-item input:checked').should('have.length', 7)
    
    // Malzeme sayacını kontrol et
    cy.get('.malzeme-sayaci').should('contain', 'Seçilen malzeme sayısı: 7')
  })

  it('Form gönderme testi - tam sipariş süreci', () => {
    // Sipariş sayfasına git
    cy.visit('http://localhost:5173/order-pizza')
    
    // İsim gir (minimum 3 karakter)
    cy.get('input[name="isim"]').type('Test Kullanıcısı')
    
    // Pizza boyutu seç (M)
    cy.get('.order-size-option').contains('M').click()
    
    // Hamur kalınlığı seç
    cy.get('select[name="hamur"]').select('İnce')
    
    // Varsayılan malzemeler zaten seçili (5 adet), bu yeterli (minimum 4)
    cy.get('.order-topping-item input:checked').should('have.length.at.least', 4)
    
    // Sipariş notu ekle
    cy.get('textarea[name="ozel"]').type('Lütfen çok acı olmasın, çocuk da yiyecek.')
    
    // Adet arttır
    cy.get('.order-quantity-btn').last().click() // + butonuna tıkla
    cy.get('.order-quantity-input').should('have.value', '2')
    
    // Toplam fiyatın güncellenmesini kontrol et
    cy.get('.order-summary-value').last().should('contain', '₺')
    
    // Sipariş ver butonunun aktif olduğunu kontrol et
    cy.get('.submit-button').should('not.be.disabled')
    
    // Formu gönder
    cy.get('.submit-button').click()
    
    // Success sayfasına yönlendirilmesini bekle
    cy.url().should('include', '/success')
    
    // Success sayfası içeriğini kontrol et
    cy.get('.success-main-title').should('contain', 'Teknolojik Yemekler')
    cy.get('.success-order-status').should('contain', 'SİPARİŞ')
  })

  it('Form validasyon testi - eksik bilgilerle gönderim engelleme', () => {
    // Sipariş sayfasına git
    cy.visit('http://localhost:5173/order-pizza')
    
    // İsim alanını boş bırak veya 3 karakterden az gir
    cy.get('input[name="isim"]').clear().type('Ab') // 2 karakter
    
    // Hamur seçimini yapma (boş bırak)
    // cy.get('select[name="hamur"]') - seçim yapmayız
    
    // Malzemelerden bazılarını kaldır (4'ün altına düşür)
    // Varsayılan 5 malzemeden 2'sini kaldır
    cy.get('.order-topping-item').contains('Pepperoni').click()
    cy.get('.order-topping-item').contains('Sosis').click()
    
    // Şimdi 3 malzeme kaldı, bu minimum 4'ün altında
    cy.get('.order-topping-item input:checked').should('have.length', 3)
    
    // Sipariş ver butonunun deaktif olduğunu kontrol et
    cy.get('.submit-button').should('be.disabled')
    
    // Hata mesajlarının görünmesi için form göndermeyi dene
    cy.get('.submit-button').click({ force: true })
    
    // Sayfa değişmemeli (success'e gitmemeli)
    cy.url().should('include', '/order-pizza')
  })

  it('Fiyat hesaplama testi', () => {
    // Sipariş sayfasına git
    cy.visit('http://localhost:5173/order-pizza')
    
    // Base price: 85.50₺
    // Varsayılan malzemeler: 5 adet × 5₺ = 25₺
    // Varsayılan adet: 1
    // Toplam: (85.50 + 25) × 1 = 110.50₺
    
    cy.get('.order-summary-value').last().should('contain', '110.50₺')
    
    // Adet arttır (2 yap)
    cy.get('.order-quantity-btn').last().click()
    
    // Yeni toplam: (85.50 + 25) × 2 = 221.00₺
    cy.get('.order-summary-value').last().should('contain', '221.00₺')
    
    // Ek malzeme ekle (1 adet daha)
    cy.get('.order-topping-item').contains('Kanada Jambonu').click()
    
    // Yeni toplam: (85.50 + 30) × 2 = 231.00₺
    cy.get('.order-summary-value').last().should('contain', '231.00₺')
  })
})