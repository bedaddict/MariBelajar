import { useEffect, useState } from 'react';

const slides = [
  {
    title: 'Belajar angka dengan cara yang menyenangkan.',
    description:
      'Kenali angka 1 sampai 10 melalui gambar yang menarik dan suara yang bisa didengarkan berulang kali.',
    image: '/img/bintang.png',
    link: '/facility.html',
    linkLabel: 'Mulai belajar angka',
  },
  {
    title: 'Setiap anak punya cara belajar sendiri.',
    description:
      'Belajar tanpa batas waktu. Amati, dengarkan, dan coba lagi sesuai ritme yang terasa nyaman.',
    image: '/img/bintang2.png',
    link: '/appointment.html',
    linkLabel: 'Jelajahi materi',
  },
];

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (isHovered || hasFocus || reducedMotion) return undefined;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIndex((index) => (index + 1) % slides.length);
      }
    }, 3000);

    return () => window.clearInterval(timer);
  }, [activeIndex, hasFocus, isHovered, reducedMotion]);

  return (
    <section
      className="hero"
      aria-label="Mari Belajar 123"
      aria-roledescription="carousel"
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      onFocusCapture={() => setHasFocus(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        aria-hidden="true"
        className={`hero-background${activeIndex === 1 ? ' is-blue' : ''}`}
      >
        {slides.map((slide, index) => (
          <img
            alt=""
            className={`hero-background-image${index === activeIndex ? ' is-active' : ''}`}
            key={slide.image}
            src={slide.image}
          />
        ))}
      </div>
      <div aria-live="off" className="hero-content">
        <h1 key={activeSlide.title}>{activeSlide.title}</h1>
        <p className="hero-copy">{activeSlide.description}</p>
        <div className="hero-actions">
          <a className="button" href={activeSlide.link}>{activeSlide.linkLabel}</a>
          <a className="button button-light" href="/about.html">Tentang kami</a>
        </div>
      </div>
      <div aria-label="Kontrol slide" className="hero-controls" role="group">
        <button
          aria-label="Slide sebelumnya"
          className="hero-arrow"
          onClick={() => setActiveIndex((index) => (index - 1 + slides.length) % slides.length)}
          type="button"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path d="m14 18-6-6 6-6" />
          </svg>
        </button>
        <button
          aria-label="Slide berikutnya"
          className="hero-arrow"
          onClick={() => setActiveIndex((index) => (index + 1) % slides.length)}
          type="button"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path d="m10 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default Hero;
