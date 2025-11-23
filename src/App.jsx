// src/App.jsx
import React, { useState } from "react";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

const features = [
  {
    title: "Digital Branding",
    description:
      "Marka kimliğine uygun görsel setleri, logolar ve kapak tasarımları üret.",
    icon: "M13.5 2c-.178 0-.356.013-.5.039V2c-.179.023-.356.055-.5.088v.015c-5.56 1.32-9 6.59-7.64 11.88 1.32 5.56 6.59 9 11.88 7.64s9-6.59 7.64-11.88c-1.11-4.44-4.95-7.56-9.38-7.73zm.5 2v7l5 3-1 1.73-6-3.6V4h2z"
  },
  {
    title: "Social Media Branding",
    description:
      "Instagram, TikTok, YouTube ve daha fazlası için post, story ve kapak tasarlat.",
    icon: "M7 10l5 3-5 3v-6zm11.5-7H5.5C4.12 3 3 4.12 3 5.5v13C3 19.88 4.12 21 5.5 21h13c1.38 0 2.5-1.12 2.5-2.5v-13C21 4.12 19.88 3 18.5 3z"
  },
  {
    title: "Image Generator",
    description:
      "Ürünlerin için AI destekli mockup'lar, lifestyle fotoğraflar ve arka planlar oluştur.",
    icon: "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"
  },
  {
    title: "Video Generator",
    description:
      "Kısa ürün videoları, reels ve reklam formatlarını otomatik ürettir.",
    icon: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"
  },
  {
    title: "Text Generator",
    description:
      "Başlık, açıklama, reklam metni ve hashtag'leri tek panelden üret.",
    icon: "M5 4v3h5.5v12h3V7H19V4z"
  },
  {
    title: "Voice Generator",
    description:
      "Ürün videolarına uygun AI seslendirmeleri hızlıca oluştur.",
    icon: "M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"
  },
];

const howItWorksSteps = [
  {
    title: "İçeriğini yükle, promptunu yaz",
    text: "Ürün görselini ya da brief'ini ekle. Hangi platform için içerik istediğini ve temel promptunu yaz; AI süreci başlatır.",
  },
  {
    title: "4 farklı AI'dan üretilen sonuçları seç",
    text: "Dört farklı AI motoru senin için alternatifler üretir. En beğendiğin taslağı seç, istersen birkaç tanesini birleştirerek devam et.",
  },
  {
    title: "Eksikleri AI ile doldur",
    text: "Yapay zeka, prompt'taki eksikleri tespit eder ve sana öneriler sunar. Renk, stil, hedef kitle gibi detayları inputlara girerek taslağı inceltirsin.",
  },
  {
    title: "İstediğin görsel hazır",
    text: "Son halini onayla; görselin yüksek çözünürlükte kaydedilir. Tek tıkla indir, sosyal medyada paylaş ya da mağaza sayfana gönder.",
  },
];

const aiMedia = [
  { id: 1, src: "/images/image1.png", label: "Product Lifestyle" },
  { id: 2, src: "/videos/video1.gif", label: "Animated Ad Creative" },
  { id: 3, src: "/images/image2.png", label: "Mockup Shot" },
  { id: 4, src: "/videos/video2.gif", label: "AI Motion Visual" },
  { id: 5, src: "/images/image3.png", label: "Social Carousel" },
  { id: 6, src: "/videos/video3.gif", label: "Loop Story Format" },
  { id: 7, src: "/images/image4.png", label: "Hero Banner" },
  { id: 8, src: "/videos/video4.gif", label: "UGC Style Clip" },
];

const testimonials = [
  {
    name: "Medine Ceylan",
    role: "Etsy Mağaza Sahibi",
    text: "Ürün görsellerimi ve açıklamalarımı tek panelden yönetmek harika. Özellikle AI görsel setleri çok zaman kazandırdı.",
    avatar: "MC"
  },
  {
    name: "Caner Öztürk",
    role: "YouTube & TikTok Creator",
    text: "Video scriptleri ve başlık önerileri benim için en kritik kısım. Auto Social, tıkanan yerlerde resmen kurtarıcı.",
    avatar: "CÖ"
  },
  {
    name: "Elif Yalçın",
    role: "E-Ticaret Yöneticisi",
    text: "Kampanya dönemlerinde yüzlerce varyasyon üretmemiz gerekiyor. Bu araçla ekip resmen nefes aldı.",
    avatar: "EY"
  },
  {
    name: "Alex Gomez",
    role: "Digital Agency Owner",
    text: "Farklı müşterilerin hesaplarını aynı yerden yönetebilmek ve AI ile hızlanmak ajans ölçeğinde ciddi avantaj.",
    avatar: "AG"
  },
  {
    name: "Sena Kılıç",
    role: "Instagram Creator",
    text: "Story ve reel fikirlerini otomatik almak, içerik takvimini doldurmayı çok kolaylaştırdı.",
    avatar: "SK"
  },
  {
    name: "Baran Demir",
    role: "eBay Satıcısı",
    text: "Ürün açıklamalarını lokal pazarlara göre optimize etmek conversion tarafında net fark yarattı.",
    avatar: "BD"
  },
  {
    name: "Claire Brown",
    role: "Fashion Designer",
    text: "Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
    avatar: "CB"
  },
  {
    name: "Francisco Lopez",
    role: "Design Lead",
    text: "Slate helps you see how many more days you need to work to reach your goal for the month and year. You see how many more days.",
    avatar: "FL"
  },
  {
    name: "Jorge Munoz",
    role: "Design Consultant",
    text: "Slate helps you see how many more days you need to work to reach your goal for the month and year. You see how many more days.",
    avatar: "JM"
  },
];

const pricingTaglines = [
  "Basit, şeffaf ve büyümeye hazır planlar.",
  "Büyüyen içerik ekibiniz için ölçeklenebilir AI paketleri.",
  "Erken beta döneminde avantajlı fiyatlar ve ekstra haklar.",
];

function getInitials(name) {
  const parts = name.trim().split(" ");
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function App() {
  const [pricingTaglineIndex, setPricingTaglineIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState("Pro");
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handlePricingTaglineClick = () => {
    setPricingTaglineIndex(
      (prev) => (prev + 1) % pricingTaglines.length
    );
  };

  const nextTestimonials = () => {
    setCurrentTestimonialIndex((prev) => 
      prev + 3 >= testimonials.length ? 0 : prev + 3
    );
  };

  const prevTestimonials = () => {
    setCurrentTestimonialIndex((prev) => 
      prev - 3 < 0 ? Math.max(0, testimonials.length - 3) : prev - 3
    );
  };

  const visibleTestimonials = testimonials.slice(
    currentTestimonialIndex,
    currentTestimonialIndex + 3
  );

  return (
    <div className="app">
      {/* Arka plan glow efektleri */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      {/* NAVBAR */}
      <header className="top-nav">
        <div className="container nav-inner">
          <div className="logo">
            <span className="logo-mark">◎</span>
            <span className="logo-text">Auto Social Studio</span>
          </div>

          <nav className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <button className="btn ghost">Log in</button>
            <button className="btn primary">Get Started</button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO + ÜST VİDEO */}
        <section id="hero" className="hero">
          <div className="hero-media-layer">
            <video
              className="hero-video-bg"
              autoPlay
              loop
              muted
              playsInline
              poster="/images/image5.jpg"
            >
              <source src="/videos/bg_video.mp4" type="video/mp4" />
            </video>
            <div className="hero-video-overlay" />
          </div>

          <div className="container hero-content">
            <div className="badge">
              <span className="badge-dot" />
              AI Powered Content Studio
            </div>

            <h1>
              <span className="hero-title-line">ELEVATE YOUR VISION,</span>
              <span className="hero-title-line gradient-text">
                IGNITE TOMORROW&apos;S INNOVATION.
              </span>
            </h1>

            <p className="hero-subtitle">
              Crafting AI-powered visuals, videos and copy for creators and
              product sellers. Tek panelde, çoklu platform için içerik üret.
            </p>

            <div className="hero-actions hero-actions-center">
              <button className="btn primary btn-xl">
                Get Started
                <svg className="btn-icon" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                className="btn ghost btn-xl"
                onClick={() => {
                  const el = document.getElementById("features");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse Features
              </button>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="section how-section">
          <div className="container">
            <div className="section-header">
              <h2>How it works?</h2>
              <p>
                Auto Social Studio, görsellerini ve metinlerini dört net adımda
                üretmen için tasarlandı.
              </p>
            </div>

            <div className="how-cards">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="how-card">
                  <div className="how-card-number">{index + 1}</div>
                  <div className="how-card-inner">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES - İYİLEŞTİRİLMİŞ İKONLARLA */}
        <section id="features" className="section features-section">
          <div className="container">
            <h2 className="section-title-left">FEATURES</h2>

            <div className="features-grid">
              {features.map((f, index) => (
                <div key={f.title} className="card feature-tile-new">
                  <div className="feature-icon-box">
                    <svg className="feature-icon-svg" fill="currentColor" viewBox="0 0 24 24">
                      <path d={f.icon} />
                    </svg>
                  </div>
                  <h3>{f.title}</h3>
                  <div className="feature-divider"></div>
                  <p>{f.description}</p>
                  <button className="feature-link-new">
                    Discuss for Projects →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEARN AUTO SOCIAL */}
        <section id="learn" className="section learn-section">
          <div className="container">
            <h2 className="section-title-left">Learn Auto Social</h2>

            <div className="learn-grid">
              <div className="learn-video-wrapper">
                <div className="learn-video-frame-no-border">
                  <img
                    src="/images/bg_illustration.png"
                    alt="Auto Social AI Illustration"
                    className="learn-illustration"
                  />
                </div>
              </div>

              <div className="learn-panel-new">
                <h3 className="learn-big-title">
                  <span className="gradient-text-learn">
                    Sosyal medyanıza
                  </span>{" "}
                  ve <span className="gradient-text-learn">E-Ticaret</span> sayfanıza yenilikçi bir dokunuş.
                </h3>
                <p className="learn-big-text">
                  Auto Social Studio, markaya özel içerik akışını AI ile
                  tasarlar. Tanıtım videoları, ürün odaklı görseller ve
                  kampanya metinlerini saniyeler içinde üretin.
                </p>

                <form
                  className="learn-form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="email"
                    placeholder="Your Email address..."
                    required
                  />
                  <button type="submit" className="btn primary">
                    Gönder
                  </button>
                </form>
                <span className="learn-note">
                  ✨ Beta listesine kaydol, ilk denemelerde öncelik kazan.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* AI GALLERY */}
        <section id="gallery" className="section gallery-section">
          <div className="container">
            <div className="section-header">
              <h2>AI Generated Gallery</h2>
              <p>
                1000+ üretilmiş görsel ve loop videodan küçük bir seçki. Aşağıda
                image + gif + image + gif şeklinde örnek içerikler yer alıyor.
              </p>
            </div>

            <div className="gallery-top">
              <div className="gallery-pill" />
              <div className="gallery-line" />
            </div>

            <div className="ai-grid">
              {aiMedia.map((item) => (
                <div key={item.id} className="ai-media-tile">
                  <div className="ai-media-inner">
                    <img src={item.src} alt={item.label} />
                    <span className="ai-media-label">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING - BORDER RADIUS EKLENMİŞ */}
        <section id="pricing" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>Pricing</h2>
              <p
                className="pricing-tagline"
                onClick={handlePricingTaglineClick}
              >
                {pricingTaglines[pricingTaglineIndex]}
              </p>
            </div>

            <div className="pricing-grid-large">
              {["Starter", "Pro", "Studio"].map((name) => (
                <div
                  key={name}
                  className={`pricing-card-rounded ${
                    name === "Pro" ? "pricing-featured" : ""
                  } ${selectedPlan === name ? "pricing-selected" : ""}`}
                  onClick={() => setSelectedPlan(name)}
                >
                  <div className="pricing-icon">
                    {name === "Starter" ? "🎯" : name === "Pro" ? "⚡" : "👑"}
                  </div>
                  
                  <h3 className="pricing-plan-name">{name}</h3>

                  <p className="pricing-price-large">
                    {name === "Starter"
                      ? "₺0"
                      : name === "Pro"
                      ? "₺399"
                      : "İletişim"}
                    {name !== "Studio" && <span className="pricing-period"> / ay</span>}
                  </p>

                  <ul className="pricing-features-list">
                    {name === "Starter" && (
                      <>
                        <li>✓ Aylık 50 içerik</li>
                        <li>✓ Tek platform entegrasyonu</li>
                        <li>✓ Temel AI metin + görsel</li>
                      </>
                    )}
                    {name === "Pro" && (
                      <>
                        <li>✓ Aylık 500 içerik</li>
                        <li>✓ Çoklu platform entegrasyonları</li>
                        <li>✓ Video ve seslendirme üretimi</li>
                        <li>✓ Öncelikli destek</li>
                      </>
                    )}
                    {name === "Studio" && (
                      <>
                        <li>✓ Ajanslara özel limitler</li>
                        <li>✓ Takım ve rol yönetimi</li>
                        <li>✓ Özel entegrasyonlar</li>
                      </>
                    )}
                  </ul>

                  <button className="btn plan-btn-large">
                    {selectedPlan === name ? "✓ Seçildi" : "Bu planı seç"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS - GENİŞLETİLMİŞ VE ÇOK YORUMLU */}
        <section id="testimonials" className="section testimonials-section-wide">
          <div className="container-wide">
            <h2 className="section-title-center">Testimonials</h2>

            <div className="testimonials-nav">
              <button
                className="circle-btn-new"
                onClick={prevTestimonials}
                disabled={currentTestimonialIndex === 0}
              >
                ←
              </button>
              <button
                className="circle-btn-new"
                onClick={nextTestimonials}
                disabled={currentTestimonialIndex + 3 >= testimonials.length}
              >
                →
              </button>
            </div>

            <div className="testimonials-grid-wide">
              {visibleTestimonials.map((t) => (
                <div key={t.name} className="testimonial-card-new">
                  <div className="testimonial-header">
                    <div className="avatar-new">{t.avatar}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                  <p className="testimonial-text-new">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="logo">
              <span className="logo-mark">◎</span>
              <span className="logo-text">Auto Social Studio</span>
            </div>
            <p className="footer-text">
              İçerik üreticileri ve ürün satıcıları için AI destekli stüdyo.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Support</a>
          </div>
          <div>
            <h4>Contact</h4>
            <p>hello@autosocial.studio</p>
            <p>© {new Date().getFullYear()} Auto Social Studio</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;