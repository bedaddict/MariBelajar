import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiArrowRight, FiCheck, FiMail } from 'react-icons/fi';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Hero from './components/Hero';
import LearningPages, {
  ArithmeticLesson,
  ArithmeticMenu,
  NumberLesson,
  SuccessPage,
} from './components/LearningPages';
import Navbar from './components/Navbar';
import { AppLink, RouterProvider } from './components/AppRouter';
import { useAppRouter } from './hooks/useAppRouter';

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'yellowpurple2504@gmail.com';

const programs = [
  {
    title: 'Mari Mengenal Angka',
    description: 'Kenali angka 1 sampai 10 melalui gambar yang jelas, papan manik hitung, dan suara yang bisa diputar berulang kali.',
    image: '/img/mari mengenal angka.jpg',
    href: '/mengenal-angka.html',
    link: 'Mulai belajar angka',
    featured: true,
    chips: [
      { label: 'Angka 1–10', bg: 'var(--marigold-soft)', color: 'var(--marigold-ink)' },
      { label: 'Audio Pelafalan', bg: 'var(--cobalt-soft)', color: 'var(--cobalt-dark)' },
      { label: 'Papan Manik', bg: 'var(--emerald-soft)', color: 'var(--emerald-ink)' },
    ],
  },
  {
    title: 'Operator Aritmatika',
    description: 'Kenali tanda tambah (+), kurang (−), kali (×), dan bagi (÷) dengan contoh visual.',
    image: '/img/aritmatika.jpg',
    href: '/aritmatika.html',
    link: 'Lihat operator',
    chips: [
      { label: '+  −  ×  ÷', bg: 'var(--coral-soft)', color: 'var(--coral-ink)' },
    ],
  },
  {
    title: 'Mari Berhitung',
    description: 'Berlatih operasi hitung dasar secara bertahap dengan bantuan balok visual.',
    image: '/img/mari berhitung.jpg',
    href: '/berhitung.html',
    link: 'Pilih latihan',
    chips: [
      { label: 'Latihan Bertahap', bg: 'var(--emerald-soft)', color: 'var(--emerald-ink)' },
    ],
  },
];

const team = [
  { name: 'Alisya Ardia', image: '/img/alisya.jpg' },
  { name: 'Dwi Rizki', image: '/img/dwi.jpg' },
  { name: 'Raisa Ammara', image: '/img/raisa.jpg' },
  { name: 'Rischa Fitria', image: '/img/rischa.jpg' },
  { name: 'Siti Nahlah', image: '/img/bila.jpg' },
];

function PageIntro({ title, children }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        {children && <div className="page-banner-copy">{children}</div>}
      </div>
    </section>
  );
}

function ProgramBento() {
  const [featured, ...compact] = programs;

  return (
    <div className="program-bento">
      <article className="bento-card bento-card-featured">
        <AppLink className="bento-media" href={featured.href} aria-label={featured.title}>
          <img src={featured.image} alt="" />
        </AppLink>
        <div className="bento-body">
          <div>
            <h3>{featured.title}</h3>
            <p>{featured.description}</p>
            <div className="bento-chip-row">
              {featured.chips.map((chip) => (
                <span
                  key={chip.label}
                  className="domain-chip"
                  style={{ background: chip.bg, color: chip.color }}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          </div>
          <AppLink className="text-action-link" href={featured.href}>
            <span>{featured.link}</span>
            <FiArrowRight size={17} aria-hidden="true" />
          </AppLink>
        </div>
      </article>

      <div className="program-bento-stack">
        {compact.map((program) => (
          <article className="bento-card bento-card-compact" key={program.title}>
            <AppLink className="bento-media" href={program.href} aria-label={program.title}>
              <img src={program.image} alt="" />
            </AppLink>
            <div className="bento-body">
              <div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="bento-chip-row">
                  {program.chips.map((chip) => (
                    <span
                      key={chip.label}
                      className="domain-chip"
                      style={{ background: chip.bg, color: chip.color }}
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
              <AppLink className="text-action-link" href={program.href}>
                <span>{program.link}</span>
                <FiArrowRight size={17} aria-hidden="true" />
              </AppLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function InteractiveTiltPhoto({ src, alt, aspect = '4 / 3', objectPosition = 'center' }) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), {
    stiffness: 220,
    damping: 26,
  });

  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.3), transparent 62%)`;

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="tilt-photo-stage">
      <motion.div
        className="tilt-photo-card"
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >
        <img
          src={src}
          alt={alt}
          style={{ aspectRatio: aspect, objectPosition }}
        />
        <motion.div
          aria-hidden="true"
          className="tilt-photo-sheen"
          style={{ background: sheenBackground }}
        />
      </motion.div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <section className="section-block section-block-warm">
        <div className="container">
          <div className="section-header">
            <h2>Mulai dari langkah kecil</h2>
            <p>
              Materi angka dan berhitung disajikan dengan gambar, pilihan sederhana,
              serta audio yang bisa diputar kapan saja.
            </p>
          </div>
          <ProgramBento />
        </div>
      </section>
      <section className="section-block">
        <div className="container about-showcase">
          <InteractiveTiltPhoto
            src="/img/belajar.jpg"
            alt="Seorang guru mendampingi anak-anak belajar bersama menggunakan alat peraga warna-warni"
          />
          <div className="about-showcase-copy">
            <h2>Ruang belajar yang ramah dan inklusif</h2>
            <p>
              Mari Belajar 123 dirancang untuk mendukung anak dengan disleksia
              mengenal angka dan memahami matematika dasar melalui pengalaman
              belajar yang lebih visual dan mudah diikuti.
            </p>
            <AppLink className="btn btn-secondary" href="/tentang.html">
              <span>Kenali kami</span>
              <FiArrowRight size={17} aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container about-hero-split">
          <div>
            <h1>Belajar berbeda, hebat dengan cara kita</h1>
            <div className="page-banner-copy">
              <p>
                Mari Belajar 123 adalah platform pembelajaran yang dirancang untuk
                mendukung anak dengan disleksia. Kami ingin membantu menciptakan
                pengalaman belajar yang positif, sederhana, dan memberdayakan.
              </p>
              <p>
                Materi angka menggabungkan tampilan visual dengan audio agar anak dapat
                belajar sesuai ritme dan cara yang terasa nyaman bagi mereka.
              </p>
            </div>
          </div>
          <InteractiveTiltPhoto
            src="/img/berlima.jpg"
            alt="Lima anggota tim pengembang Mari Belajar 123 berdiri berdampingan"
            aspect="16 / 10"
            objectPosition="center 20%"
          />
        </div>
      </section>

      <section className="section-block section-block-warm">
        <div className="container about-showcase">
          <div className="bts-collage" aria-label="Kolase foto diskusi tim Mari Belajar 123">
            <motion.figure
              className="bts-circle bts-circle-main"
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <img
                src="/img/bareng1.jpg"
                alt="Tim Mari Belajar 123 duduk melingkar berdiskusi dengan laptop saat merancang konsep web"
              />
            </motion.figure>
            <motion.figure
              className="bts-circle bts-circle-left"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <img
                src="/img/bareng2.jpg"
                alt="Anggota tim saling bertukar pendapat di depan laptop untuk menyempurnakan tampilan materi"
              />
            </motion.figure>
            <motion.figure
              className="bts-circle bts-circle-right"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <img
                src="/img/bareng3.jpg"
                alt="Suasana kerja kelompok tim Mari Belajar 123 saat mengecek hasil rancangan bersama"
              />
            </motion.figure>
          </div>

          <div className="about-showcase-copy">
            <h2>Di balik layar Mari Belajar 123</h2>
            <p>
              Proyek ini berawal dari tugas kelompok mata kuliah{' '}
              <strong>Interaksi Manusia dan Komputer</strong> pada semester 5. Selama
              kurang lebih tiga bulan, kami duduk bersama merumuskan gagasan dari nol,
              mulai dari riset kebutuhan belajar ramah disleksia, menyusun rancangan
              antarmuka di Figma, hingga mewujudkannya menjadi web pertama berbasis
              Bootstrap dan SCSS.
            </p>
            <p style={{ marginBottom: 0 }}>
              Dari fondasi tersebut, proyek ini kemudian terus dikembangkan ulang
              menggunakan <strong>React</strong> agar interaksi belajarnya terasa lebih
              halus, responsif, dan menyenangkan untuk dicoba siapa saja.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <h2>Orang-orang di balik proyek ini</h2>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <motion.article
                className="team-card"
                key={member.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="team-portrait-wrap">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>Tim pengembang</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FeaturePage({ type }) {
  const isNumbers = type === 'numbers';
  const points = isNumbers
    ? [
        'Angka 1–10 dengan ilustrasi yang mudah dikenali dan papan manik hitung.',
        'Tekan tombol audio untuk mendengar pelafalan angka kapan saja.',
        'Gunakan tombol sebelumnya dan berikutnya tanpa batas waktu.',
      ]
    : [
        'Penjumlahan (+) dan pengurangan (−) dengan visual balok interaktif.',
        'Perkalian (×) dan pembagian (÷) dalam kelompok yang mudah diamati.',
        'Latihan dapat diulang kapan saja jika ingin mencoba lagi.',
      ];

  return (
    <>
      <PageIntro
        title={isNumbers ? 'Mari mengenal angka!' : 'Mari mengenal operator aritmatika!'}
      >
        <p>
          {isNumbers
            ? 'Kenali angka 1 sampai 10 lewat gambar dan pelafalan audio. Pilih angka yang ingin dipelajari dan dengarkan suaranya.'
            : 'Kenali penjumlahan, pengurangan, perkalian, dan pembagian dengan contoh visual dan latihan sederhana.'}
        </p>
      </PageIntro>
      <section className="section-block">
        <div className="container feature-split">
          <div className="feature-visual-frame">
            <img
              src={isNumbers ? '/img/mari mengenal angka.jpg' : '/img/aritmatika.jpg'}
              alt=""
            />
          </div>
          <div>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginBottom: 18 }}>
              {isNumbers ? 'Belajar sesuai ritme sendiri' : 'Empat operasi dasar'}
            </h2>
            <ul className="feature-checklist">
              {points.map((point) => (
                <li key={point}>
                  <span className="check-badge" aria-hidden="true">
                    <FiCheck size={15} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <AppLink
              className="btn btn-primary"
              href={isNumbers ? '/belajar-angka.html' : '/operator.html'}
            >
              <span>{isNumbers ? 'Mulai mengenal angka' : 'Lihat materi operator'}</span>
              <FiArrowRight size={18} aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [status, setStatus] = useState('');

  const prepareEmail = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const topic = formData.get('topic');
    const message = formData.get('message');
    const body = [
      `Nama: ${name}`,
      `Email balasan: ${email}`,
      `Topik: ${topic}`,
      '',
      'Pesan:',
      message,
    ].join('\n');

    setStatus('Pesanmu sudah disiapkan. Silakan lanjutkan pengiriman melalui aplikasi emailmu.');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Mari Belajar 123 — ${topic}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageIntro title="Kami siap mendengarkan">
        <p>
          Punya pertanyaan, ide materi, atau saran agar Mari Belajar 123 makin
          nyaman digunakan? Tulis pesanmu melalui formulir di bawah ini.
        </p>
      </PageIntro>
      <section className="section-block">
        <div className="container contact-grid">
          <div className="contact-info-card">
            <h2>Ada yang ingin disampaikan?</h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 14 }}>
              Kamu bisa menghubungi kami seputar:
            </p>
            <ul className="contact-topics-list">
              <li>Pertanyaan tentang materi angka dan berhitung</li>
              <li>Saran tentang aksesibilitas dan kemudahan belajar</li>
              <li>Masukan untuk pengembangan Mari Belajar 123</li>
            </ul>
            <p className="contact-privacy-note">
              Situs ini tidak menyimpan data pribadi dari formulir yang kamu isi.
            </p>
          </div>

          <form className="contact-form-card" onSubmit={prepareEmail}>
            <div className="form-row-2">
              <label className="form-field">
                Nama
                <input autoComplete="name" name="name" required />
              </label>
              <label className="form-field">
                Email untuk balasan
                <input autoComplete="email" name="email" required type="email" />
              </label>
            </div>
            <label className="form-field">
              Topik pesan
              <select defaultValue="Pertanyaan umum" name="topic">
                <option>Pertanyaan umum</option>
                <option>Materi belajar</option>
                <option>Aksesibilitas</option>
                <option>Saran dan masukan</option>
              </select>
            </label>
            <label className="form-field">
              Pesan
              <textarea name="message" required rows="5" />
            </label>
            <div>
              <button className="btn btn-primary" type="submit">
                <span>Kirim pesan</span>
                <FiArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
            {status && (
              <motion.p
                className="contact-status-msg"
                aria-live="polite"
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {status}
              </motion.p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <PageIntro title="Yuk kembali belajar">
      <p>Alamat yang dibuka tidak tersedia. Kamu bisa kembali ke halaman utama.</p>
      <div style={{ marginTop: 22 }}>
        <AppLink className="btn btn-primary" href="/">
          <span>Kembali ke beranda</span>
          <FiArrowRight size={17} aria-hidden="true" />
        </AppLink>
      </div>
    </PageIntro>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <AppLink className="footer-brand-title" href="/">
            Mari Belajar 123
          </AppLink>
          <p className="footer-tagline">
            Belajar angka dan berhitung dengan cara yang menyenangkan dan ramah disleksia.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Navigasi footer">
          <AppLink href="/tentang.html">Tentang kami</AppLink>
          <AppLink href="/mengenal-angka.html">Mengenal angka</AppLink>
          <AppLink href="/aritmatika.html">Aritmatika</AppLink>
          <AppLink href="/berhitung.html">Berhitung</AppLink>
          <AppLink href="/kontak.html">Kontak</AppLink>
        </nav>
        <a className="footer-email-link" href={`mailto:${CONTACT_EMAIL}`}>
          <FiMail size={16} aria-hidden="true" />
          <span>{CONTACT_EMAIL}</span>
        </a>
      </div>
    </footer>
  );
}

function AppContent() {
  const { path } = useAppRouter();

  useEffect(() => {
    document.title = 'Mari Belajar 123 — Belajar angka dan berhitung';
  }, [path]);

  let page;
  if (path === '/') {
    page = <HomePage />;
  } else if (path === '/tentang.html' || path === '/about.html') {
    page = <AboutPage />;
  } else if (path === '/mengenal-angka.html' || path === '/facility.html') {
    page = <FeaturePage type="numbers" />;
  } else if (path === '/belajar-angka.html' || path === '/appointment.html') {
    page = <NumberLesson />;
  } else if (path === '/aritmatika.html' || path === '/team.html') {
    page = <FeaturePage type="operators" />;
  } else if (path === '/operator.html' || path === '/testimonial.html') {
    page = <LearningPages />;
  } else if (path === '/berhitung.html' || path === '/call-to-action.html' || path === '/classes.html') {
    page = <ArithmeticMenu />;
  } else if (path === '/penjumlahan.html' || path === '/pertambahan.html') {
    page = <ArithmeticLesson key="addition" operation="addition" />;
  } else if (path === '/pengurangan.html') {
    page = <ArithmeticLesson key="subtraction" operation="subtraction" />;
  } else if (path === '/perkalian.html') {
    page = <ArithmeticLesson key="multiplication" operation="multiplication" />;
  } else if (path === '/pembagian.html') {
    page = <ArithmeticLesson key="division" operation="division" />;
  } else if (path === '/selesai.html' || path === '/selamatop.html') {
    page = <SuccessPage />;
  } else if (path === '/kontak.html' || path === '/contact.html') {
    page = <ContactPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content" className="app-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {page}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppContent />
        <SpeedInsights />
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
