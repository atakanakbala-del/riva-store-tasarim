/* ==========================================================================
   RIVA STORE — Interactive E-Commerce Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 2500;
  const SHIPPING_COST = 89.90;

  // Hero Pillar Slides (Mobilya / Elektronik / Petshop)
  const HERO_SLIDES = [
    {
      eyebrow: 'Yeni Sezon Mobilya Seçkisi',
      title: 'Yaşam Alanınıza Zamansız Zarafet',
      subtitle: 'Doğal meşe dokular, fonksiyonel antre dolapları ve aynalı makyaj masalarıyla evinizi yeniden keşfedin.',
      img: 'assets/prod-vanity.jpg',
      ctaText: 'Mobilyaları Keşfet',
      cat: 'mobilya'
    },
    {
      eyebrow: 'Akıllı Ev & İklimlendirme',
      title: 'Dört Mevsim Sessiz ve Akıllı Konfor',
      subtitle: 'Uzaktan kumandalı duvar tipi seramik ısıtıcılar, sessiz vantilatörler ve ultrasonik hava nemlendiriciler.',
      img: 'assets/prod-fan.jpg',
      ctaText: 'Elektroniği İncele',
      cat: 'elektronik'
    },
    {
      eyebrow: 'Premium Petshop Koleksiyonu',
      title: 'Sevimli Dostlarınız İçin En İyisi',
      subtitle: 'Veteriner onaylı seçkin mamalar, avantajlı 24’lü yaş mama paketleri ve sağlıklı ödül serileri.',
      img: 'assets/prod-petfood.jpg',
      ctaText: 'Petshop Fırsatları',
      cat: 'petshop'
    }
  ];

  // Curated Product Catalog (faithfully upgraded from the original store's categories)
  const PRODUCTS = [
    {
      id: 1,
      title: 'Nordik 2 Kapaklı Meşe & Beyaz Çok Amaçlı Antre Dolabı',
      category: 'mobilya',
      categoryLabel: 'Mobilya & Dekorasyon',
      price: 3890.00,
      oldPrice: 4690.00,
      rating: 4.9,
      reviews: 128,
      img: 'assets/prod-cabinet.jpg',
      badges: [{ text: '-%17', type: 'discount' }],
      variants: ['Beyaz / Doğal Meşe', 'Krem / Ceviz'],
      description: '1. sınıf E1 sertifikalı yonga levha gövde, yavaş kapanan menteşe sistemi ve 16 çift ayakkabı kapasiteli raf düzeniyle giriş alanınıza düzenli bir görünüm kazandırır.',
      specs: ['Ölçüler: 80 × 95 × 36 cm', 'Kolay kurulum şeması & 2 yıl garanti', 'Ücretsiz adrese teslimat']
    },
    {
      id: 2,
      title: 'Siena Aynalı Makyaj Masası ve Kadife Puf Takımı',
      category: 'mobilya',
      categoryLabel: 'Mobilya & Dekorasyon',
      price: 6490.00,
      oldPrice: 7990.00,
      rating: 4.9,
      reviews: 94,
      img: 'assets/prod-vanity.jpg',
      badges: [{ text: '-%19', type: 'discount' }, { text: 'ÇOK SATAN', type: 'bestseller' }],
      variants: ['Doğal Meşe / Antrasit Puf', 'Krem / Vizon Puf'],
      description: 'Geniş gizli çekmece bölmeleri, yüksek çözünürlüklü çerçeveli aynası ve yumuşak dokulu kadife pufuyla yatak odanıza butik bir zarafet katar.',
      specs: ['Ölçüler: 110 × 138 × 45 cm', 'Çizilmez mat lake kaplama', 'Kadife puf fiyata dahildir']
    },
    {
      id: 3,
      title: 'AeroHeat 2000W Duvar Tipi Uzaktan Kumandalı Seramik Isıtıcı',
      category: 'elektronik',
      categoryLabel: 'Elektronik & İklim',
      price: 2790.00,
      oldPrice: 3450.00,
      rating: 4.8,
      reviews: 215,
      img: 'assets/prod-heater.jpg',
      badges: [{ text: '-%19', type: 'discount' }],
      variants: ['Mat Beyaz', 'Krem'],
      description: 'PTC seramik ısıtma teknolojisi ile saniyeler içinde homojen sıcaklık sağlar. Dijital LED termostat, zamanlayıcı ve uzaktan kumanda ile tam kontrol.',
      specs: ['2000W Çift Kademeli Isıtma', 'Aşırı ısınma koruması & 24 saat zamanlayıcı', 'Sessiz çalışma (38 dB)']
    },
    {
      id: 4,
      title: 'Vento Pro Ultra Sessiz Ayaklı Dijital Vantilatör',
      category: 'elektronik',
      categoryLabel: 'Elektronik & İklim',
      price: 2390.00,
      oldPrice: null,
      rating: 4.8,
      reviews: 76,
      img: 'assets/prod-fan.jpg',
      badges: [{ text: 'YENİ', type: 'new' }],
      variants: ['Mat Siyah', 'Koyu Titanyum'],
      description: 'DC fırçasız motor teknolojisi sayesinde gece modunda fısıltı sessizliğinde çalışır. 90° yatay salınım ve 12 kademeli doğal rüzgar simülasyonu.',
      specs: ['DC Enerji Tasarruflu Motor', 'Gece & Uyku Modu', 'Yükseklik ayarlı metal gövde']
    },
    {
      id: 5,
      title: 'PureMist 4.5L Akıllı Ultrasonik Hava Nemlendirici & Aroma Difüzör',
      category: 'elektronik',
      categoryLabel: 'Elektronik & İklim',
      price: 1690.00,
      oldPrice: 2090.00,
      rating: 4.9,
      reviews: 164,
      img: 'assets/prod-humidifier.jpg',
      badges: [{ text: 'YENİ', type: 'new' }, { text: '-%19', type: 'discount' }],
      variants: ['Mat Beyaz (4.5L)'],
      description: 'Odanızın nem dengesini ideal %45-%55 aralığında tutarak daha rahat bir uyku ve sağlıklı solunum ortamı oluşturur. Üstten kolay su doldurma.',
      specs: ['36 saate kadar kesintisiz çalışma', '26 dB ultra sessiz uyku modu', 'Susuz kalınca otomatik kapanma']
    },
    {
      id: 6,
      title: 'Pro Gourmet Yetişkin Kedi Yaş Mama Avantaj Paketi (24 × 85g)',
      category: 'petshop',
      categoryLabel: 'Petshop Çok Satanlar',
      price: 1149.00,
      oldPrice: 1390.00,
      rating: 5.0,
      reviews: 342,
      img: 'assets/prod-petfood.jpg',
      badges: [{ text: 'x24 PAKET', type: 'bundle' }, { text: 'ÇOK SATAN', type: 'bestseller' }],
      variants: ['Somonlu (24’lü)', 'Tavuklu & Hindili (24’lü)', 'Kısırlaştırılmış Karışık (24’lü)'],
      description: 'Yüksek gerçek et oranı, taurin ve omega-3 desteği ile kedinizin bağışıklık sistemini ve tüy parlaklığını destekleyen ekonomik 24’lü kutu.',
      specs: ['24 Adet × 85g taze porsiyon', 'Şeker ve yapay renklendirici içermez', 'Aynı gün taze stoktan kargo']
    },
    {
      id: 7,
      title: 'VelvetAir 1800W İyonik Profesyonel Saç Kurutma Makinesi',
      category: 'kisisel',
      categoryLabel: 'Kişisel Bakım',
      price: 3490.00,
      oldPrice: 4290.00,
      rating: 4.9,
      reviews: 118,
      img: 'assets/prod-hairdryer.jpg',
      badges: [{ text: '-%19', type: 'discount' }, { text: 'ÇOK SATAN', type: 'bestseller' }],
      variants: ['Bordo / Antrasit', 'Şampanya / Siyah'],
      description: 'Yüksek hızlı dijital motoru ve negatif iyon teknolojisiyle saçları yıpratmadan elektriklenmesiz, parlak ve hızlı kurutma performansı sunar.',
      specs: ['Manyetik fön başlığı dahil', 'Akıllı ısı kontrol sensörü', '420g ultra hafif ergonomik tasarım']
    },
    {
      id: 8,
      title: 'Aura 7 Parça Mat Krem Seramik & Granit Tencere Seti',
      category: 'setler',
      categoryLabel: 'Setli Ürünler',
      price: 4890.00,
      oldPrice: 6250.00,
      rating: 4.9,
      reviews: 203,
      img: 'assets/prod-cookware.jpg',
      badges: [{ text: '7 PARÇA SET', type: 'bundle' }, { text: '-%22', type: 'discount' }],
      variants: ['Mat Krem / Şampanya', 'Taş Grisi / Şampanya'],
      description: '20 cm ve 24 cm derin tencere, 26 cm basık tencere ve 26 cm tavadan oluşan PFOA içermeyen sağlıklı yanmaz-yapışmaz şef seti.',
      specs: ['İndüksiyon dahil tüm ocaklara uyumlu', 'Isınmayan ergonomik metal kulplar', 'Pyrex buhar çıkışlı cam kapaklar']
    },
    {
      id: 9,
      title: 'ChefPro 1500W Paslanmaz Çelik 4’ü 1 Arada El Blender Seti',
      category: 'setler',
      categoryLabel: 'Setli Ürünler',
      price: 2490.00,
      oldPrice: 3190.00,
      rating: 4.8,
      reviews: 187,
      img: 'assets/prod-blender.jpg',
      badges: [{ text: 'SET FIRSATI', type: 'bundle' }, { text: '-%22', type: 'discount' }],
      variants: ['Mat Siyah / Inox'],
      description: 'Güçlü 1500W bakır motor, 4 kanatlı titanyum bıçaklar ve çizilmez 1.5L cam doğrayıcı kasesiyle mutfaktaki tüm hazırlıkları saniyelere indirir.',
      specs: ['1500W Turbo Motor', '1.5L Cam doğrayıcı + Çırpıcı + Ölçü kabı', 'Bulaşık makinesinde yıkanabilir aksesuarlar']
    }
  ];

  // Persistent State
  const state = {
    filter: 'all',
    sort: 'featured',
    heroIndex: 0,
    couponApplied: false,
    cart: loadJSON('riva_cart_v1', [
      { id: 1, variant: 'Beyaz / Doğal Meşe', qty: 1 }
    ]),
    favorites: loadJSON('riva_fav_v1', [2, 8])
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem('riva_cart_v1', JSON.stringify(state.cart));
      localStorage.setItem('riva_fav_v1', JSON.stringify(state.favorites));
    } catch { /* ignore storage restrictions */ }
  }

  // Format Turkish Lira cleanly: 4.890,00 ₺
  function formatTRY(amount) {
    return new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount) + ' ₺';
  }

  // DOM References
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    header: $('#siteHeader'),
    productGrid: $('#productGrid'),
    productCountLabel: $('#productCountLabel'),
    sortSelect: $('#sortSelect'),
    searchInput: $('#searchInput'),
    mobileSearchInput: $('#mobileSearchInput'),
    searchClear: $('#searchClear'),
    searchDropdown: $('#searchDropdown'),
    backdrop: $('#backdrop'),
    cartDrawer: $('#cartDrawer'),
    favDrawer: $('#favDrawer'),
    mobileMenuDrawer: $('#mobileMenuDrawer'),
    quickViewModal: $('#quickViewModal'),
    quickViewContent: $('#quickViewContent'),
    cartCount: $('#cartCount'),
    cartDrawerCount: $('#cartDrawerCount'),
    favCount: $('#favCount'),
    cartBody: $('#cartBody'),
    cartFooter: $('#cartFooter'),
    cartSubtotal: $('#cartSubtotal'),
    cartDiscount: $('#cartDiscount'),
    discountRow: $('#discountRow'),
    cartShipping: $('#cartShipping'),
    cartTotal: $('#cartTotal'),
    shippingMeterText: $('#shippingMeterText'),
    shippingMeterFill: $('#shippingMeterFill'),
    favBody: $('#favBody'),
    toast: $('#toast'),
    toastText: $('#toastText'),
    heroMainImg: $('#heroMainImg'),
    heroEyebrow: $('#heroEyebrow'),
    heroTitle: $('#heroTitle'),
    heroSubtitle: $('#heroSubtitle'),
    heroPrimaryCta: $('#heroPrimaryCta')
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toastText.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }

  // ========================================================================
  // HERO PILLAR SWITCHER
  // ========================================================================
  function setHeroSlide(index) {
    state.heroIndex = index;
    const slide = HERO_SLIDES[index];
    els.heroMainImg.style.opacity = '0.35';
    setTimeout(() => {
      els.heroMainImg.src = slide.img;
      els.heroEyebrow.textContent = slide.eyebrow;
      els.heroTitle.textContent = slide.title;
      els.heroSubtitle.textContent = slide.subtitle;
      els.heroPrimaryCta.dataset.catJump = slide.cat;
      els.heroPrimaryCta.childNodes[0].textContent = slide.ctaText + ' ';
      els.heroMainImg.style.opacity = '1';
    }, 160);

    $$('.hero-pill').forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  $$('.hero-pill').forEach(btn => {
    btn.addEventListener('click', () => setHeroSlide(Number(btn.dataset.slide)));
  });

  // ========================================================================
  // RENDER PRODUCT GRID
  // ========================================================================
  function getFilteredProducts() {
    let list = PRODUCTS.slice();
    if (state.filter === 'firsat') {
      list = list.filter(p => p.oldPrice !== null);
    } else if (state.filter !== 'all') {
      list = list.filter(p => p.category === state.filter);
    }

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    els.productCountLabel.textContent = `${items.length} Ürün Listeleniyor`;

    els.productGrid.innerHTML = items.map(p => {
      const isFav = state.favorites.includes(p.id);
      const installment = formatTRY(p.price / 12);
      const badgesHtml = (p.badges || []).map(b =>
        `<span class="badge badge--${b.type}">${b.text}</span>`
      ).join('');

      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media" data-quick-view="${p.id}">
            <div class="product-badges">${badgesHtml}</div>
            <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-toggle="${p.id}" aria-label="Favorilere ekle">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
            <div class="product-quick-bar">
              <button class="quick-add-btn" data-add-cart="${p.id}" type="button">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Sepete Ekle
              </button>
              <button class="quick-view-btn" data-quick-view="${p.id}" type="button" aria-label="Hızlı İncele">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-cat">${p.categoryLabel}</span>
              <span class="product-rating tnum">
                <svg width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ${p.rating.toFixed(1)} (${p.reviews})
              </span>
            </div>

            <h3 class="product-title" data-quick-view="${p.id}">${p.title}</h3>

            <div class="product-price-block">
              <div class="price-row">
                <span class="price-current tnum">${formatTRY(p.price)}</span>
                ${p.oldPrice ? `<span class="price-old tnum">${formatTRY(p.oldPrice)}</span>` : ''}
              </div>
              <div class="price-installment tnum">12 × ${installment} taksit</div>
            </div>

            <button class="mobile-add-btn" data-add-cart="${p.id}" type="button">
              + Sepete Ekle
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // ========================================================================
  // CART & FAVORITES LOGIC
  // ========================================================================
  function addToCart(productId, variant = null, qty = 1) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;
    const chosenVariant = variant || prod.variants[0];
    const existing = state.cart.find(c => c.id === productId && c.variant === chosenVariant);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, variant: chosenVariant, qty });
    }
    saveState();
    renderCart();
    showToast(`"${prod.title.slice(0, 32)}..." sepete eklendi`);
  }

  window.addToCartById = (id) => {
    addToCart(id);
    openOverlay(els.cartDrawer);
  };

  function updateCartQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveState();
    renderCart();
  }

  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    if (idx > -1) {
      state.favorites.splice(idx, 1);
      showToast('Favorilerden çıkarıldı');
    } else {
      state.favorites.push(productId);
      showToast('Favorilere eklendi');
    }
    saveState();
    renderProducts();
    renderFavorites();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, item) => s + item.qty, 0);
    els.cartCount.textContent = totalCount;
    els.cartDrawerCount.textContent = `(${totalCount})`;

    const subtotal = state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    // Free shipping meter
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    els.shippingMeterFill.style.width = `${pct}%`;
    if (subtotal === 0) {
      els.shippingMeterText.innerHTML = `Ücretsiz kargo için <strong>${formatTRY(FREE_SHIPPING_THRESHOLD)}</strong> tutarında ürün ekleyin.`;
    } else if (remaining > 0) {
      els.shippingMeterText.innerHTML = `Ücretsiz kargo için <strong>${formatTRY(remaining)}</strong> daha ekleyin.`;
    } else {
      els.shippingMeterText.innerHTML = `<strong style="color: var(--success);">Tebrikler! Siparişiniz Ücretsiz Kargo kazandınız.</strong>`;
    }

    if (state.cart.length === 0) {
      els.cartFooter.hidden = true;
      els.cartBody.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <p style="font-weight: 700; color: var(--ink-primary); margin-bottom: 6px;">Sepetiniz henüz boş</p>
          <p style="font-size: 13px; margin-bottom: 20px;">Seçkin koleksiyonumuzu keşfetmeye hemen başlayın.</p>
          <button class="btn btn-dark" data-close-all type="button">Alışverişe Başla</button>
        </div>
      `;
      return;
    }

    els.cartFooter.hidden = false;
    els.cartBody.innerHTML = state.cart.map((item, idx) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.title}" class="cart-item-img" />
          <div class="cart-item-info">
            <div class="cart-item-title">${p.title}</div>
            <div class="cart-item-variant">${item.variant}</div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button class="qty-btn" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Azalt">−</button>
                <span class="qty-val tnum">${item.qty}</span>
                <button class="qty-btn" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Artır">+</button>
              </div>
              <span class="cart-item-price tnum">${formatTRY(p.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const discount = state.couponApplied ? subtotal * 0.10 : 0;
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal - discount + shipping;

    els.cartSubtotal.textContent = formatTRY(subtotal);
    els.discountRow.hidden = !state.couponApplied;
    els.cartDiscount.textContent = `-${formatTRY(discount)}`;
    els.cartShipping.textContent = shipping === 0 ? 'Ücretsiz' : formatTRY(shipping);
    els.cartTotal.textContent = formatTRY(total);
  }

  function renderFavorites() {
    const count = state.favorites.length;
    els.favCount.textContent = count;
    els.favCount.hidden = count === 0;

    if (count === 0) {
      els.favBody.innerHTML = `
        <div class="cart-empty">
          <p style="font-weight: 700; color: var(--ink-primary); margin-bottom: 6px;">Favori listeniz boş</p>
          <p style="font-size: 13px;">Beğendiğiniz ürünlerin kalp ikonuna tıklayarak buraya kaydedebilirsiniz.</p>
        </div>
      `;
      return;
    }

    els.favBody.innerHTML = state.favorites.map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.title}" class="cart-item-img" />
          <div class="cart-item-info">
            <div class="cart-item-title">${p.title}</div>
            <div class="cart-item-price tnum" style="margin: 6px 0 10px;">${formatTRY(p.price)}</div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-dark" style="height: 32px; padding: 0 14px; font-size: 12px;" data-add-cart="${p.id}" type="button">Sepete Ekle</button>
              <button class="btn btn-outline" style="height: 32px; padding: 0 12px; font-size: 12px;" data-fav-toggle="${p.id}" type="button">Kaldır</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ========================================================================
  // QUICK VIEW MODAL
  // ========================================================================
  function openQuickView(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    let selectedVariant = p.variants[0];

    els.quickViewContent.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${p.img}" alt="${p.title}" />
        </div>
        <div class="modal-content">
          <button class="close-btn modal-close" data-close-all aria-label="Kapat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <span class="product-cat" style="margin-bottom: 6px;">${p.categoryLabel}</span>
          <h2 style="font-family: var(--font-serif); font-size: 26px; line-height: 1.2; margin-bottom: 10px;">${p.title}</h2>

          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
            <span class="price-current tnum" style="font-size: 22px;">${formatTRY(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old tnum">${formatTRY(p.oldPrice)}</span>` : ''}
            <span class="product-rating tnum" style="margin-left: auto;">★ ${p.rating.toFixed(1)} (${p.reviews} değerlendirme)</span>
          </div>

          <p style="font-size: 14px; color: var(--ink-secondary); line-height: 1.65;">${p.description}</p>

          <div class="variant-group">
            <div class="variant-label">Seçenek</div>
            <div class="variant-pills" id="qvVariants">
              ${p.variants.map((v, i) => `
                <button type="button" class="variant-pill ${i === 0 ? 'active' : ''}" data-v="${v}">${v}</button>
              `).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 10px;">
            <button type="button" class="btn btn-brand" style="flex: 1;" id="qvAddBtn">Sepete Ekle</button>
            <button type="button" class="btn btn-outline" style="padding: 0 18px;" data-fav-toggle="${p.id}">
              ${state.favorites.includes(p.id) ? 'Favorilerde' : 'Favorile'}
            </button>
          </div>

          <div class="modal-specs">
            ${p.specs.map(s => `<div>• ${s}</div>`).join('')}
          </div>
        </div>
      </div>
    `;

    $$('#qvVariants .variant-pill', els.quickViewContent).forEach(btn => {
      btn.addEventListener('click', () => {
        selectedVariant = btn.dataset.v;
        $$('#qvVariants .variant-pill', els.quickViewContent).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    $('#qvAddBtn', els.quickViewContent).addEventListener('click', () => {
      addToCart(p.id, selectedVariant, 1);
      closeAllOverlays();
      openOverlay(els.cartDrawer);
    });

    openOverlay(els.quickViewModal);
  }

  // ========================================================================
  // LIVE SEARCH
  // ========================================================================
  function handleSearch(query) {
    const q = query.trim().toLocaleLowerCase('tr');
    els.searchClear.classList.toggle('visible', q.length > 0);
    if (!q) {
      els.searchDropdown.classList.remove('open');
      return;
    }

    const matches = PRODUCTS.filter(p =>
      p.title.toLocaleLowerCase('tr').includes(q) ||
      p.categoryLabel.toLocaleLowerCase('tr').includes(q)
    );

    if (matches.length === 0) {
      els.searchDropdown.innerHTML = `<div style="padding: 18px; text-align: center; font-size: 13.5px; color: var(--ink-muted);">"${query}" için sonuç bulunamadı.</div>`;
    } else {
      els.searchDropdown.innerHTML = `
        <div class="search-dd-header">${matches.length} Ürün Bulundu</div>
        ${matches.map(p => `
          <button type="button" class="search-result-item" data-quick-view="${p.id}">
            <img src="${p.img}" alt="${p.title}" class="search-result-thumb" />
            <div class="search-result-meta">
              <div class="search-result-title">${p.title}</div>
              <div class="search-result-cat">${p.categoryLabel}</div>
            </div>
            <div class="search-result-price tnum">${formatTRY(p.price)}</div>
          </button>
        `).join('')}
      `;
    }
    els.searchDropdown.classList.add('open');
  }

  els.searchInput.addEventListener('input', e => handleSearch(e.target.value));
  els.searchClear.addEventListener('click', () => {
    els.searchInput.value = '';
    handleSearch('');
    els.searchInput.focus();
  });

  if (els.mobileSearchInput) {
    els.mobileSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = e.target.value.trim().toLocaleLowerCase('tr');
        const hit = PRODUCTS.find(p => p.title.toLocaleLowerCase('tr').includes(q) || p.categoryLabel.toLocaleLowerCase('tr').includes(q));
        if (hit) openQuickView(hit.id);
        else showToast('Eşleşen ürün bulunamadı');
      }
    });
  }

  document.addEventListener('click', e => {
    if (!$('#desktopSearchWrap').contains(e.target)) {
      els.searchDropdown.classList.remove('open');
    }
  });

  // ========================================================================
  // OVERLAYS, DELEGATED EVENTS, FILTERS & ACCORDIONS
  // ========================================================================
  function closeAllOverlays() {
    els.backdrop.classList.remove('open');
    [els.cartDrawer, els.favDrawer, els.mobileMenuDrawer, els.quickViewModal].forEach(el => el.classList.remove('open'));
    document.body.style.overflow = '';
  }

  function openOverlay(el) {
    closeAllOverlays();
    els.backdrop.classList.add('open');
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  els.backdrop.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  $('#openCartDrawer').addEventListener('click', () => openOverlay(els.cartDrawer));
  $('#openFavDrawer').addEventListener('click', () => openOverlay(els.favDrawer));
  $('#openMobileMenu').addEventListener('click', () => openOverlay(els.mobileMenuDrawer));
  $('#openAccountToast').addEventListener('click', () => showToast('Üye girişi ekranı hazır — demo modunda geziniyorsunuz'));

  function setActiveCategory(cat) {
    state.filter = cat;
    $$('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === cat));
    $$('.cat-nav-link').forEach(l => l.classList.toggle('active', l.dataset.catJump === cat));
    renderProducts();
  }

  // Global click delegation
  document.addEventListener('click', e => {
    const closeBtn = e.target.closest('[data-close-all]');
    if (closeBtn) {
      closeAllOverlays();
      return;
    }

    const favBtn = e.target.closest('[data-fav-toggle]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(Number(favBtn.dataset.favToggle));
      return;
    }

    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(Number(addBtn.dataset.addCart));
      return;
    }

    const qvBtn = e.target.closest('[data-quick-view]');
    if (qvBtn) {
      els.searchDropdown.classList.remove('open');
      openQuickView(Number(qvBtn.dataset.quickView));
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-idx]');
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.qtyDelta));
      return;
    }

    const jumpLink = e.target.closest('[data-cat-jump]');
    if (jumpLink) {
      const cat = jumpLink.dataset.catJump;
      setActiveCategory(cat);
      closeAllOverlays();
    }
  });

  // Filter tabs & sort
  $$('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => setActiveCategory(tab.dataset.filter));
  });

  els.sortSelect.addEventListener('change', e => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Coupon & Checkout
  $('#applyCouponBtn').addEventListener('click', () => {
    const code = $('#couponInput').value.trim().toUpperCase();
    if (code === 'HOSGELDIN10') {
      state.couponApplied = true;
      renderCart();
      showToast('%10 HOSGELDIN10 indirimi uygulandı!');
    } else {
      showToast('Geçerli kod: HOSGELDIN10');
    }
  });

  $('#checkoutBtn').addEventListener('click', () => {
    showToast('Siparişiniz alındı! Güvenli ödeme ekranına yönlendiriliyorsunuz...');
    setTimeout(() => closeAllOverlays(), 1400);
  });

  // Newsletter form
  $('#newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#newsletterEmail');
    if (input.value.trim()) {
      showToast('E-bülten kaydınız tamamlandı! %10 kodunuz: HOSGELDIN10');
      input.value = '';
    }
  });

  // Mobile footer accordions
  $$('.footer-col-title').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.innerWidth <= 600) {
        btn.parentElement.classList.toggle('open');
      }
    });
  });

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    els.header.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  // Initial render
  renderProducts();
  renderCart();
  renderFavorites();
})();
