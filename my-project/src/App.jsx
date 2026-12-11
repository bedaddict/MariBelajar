import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import LearningPages, {
  ArithmeticLesson,
  ArithmeticMenu,
  NumberLesson,
  SuccessPage,
} from './components/LearningPages';
import Navbar from './components/Navbar';

const CONTACT_EMAIL = 'yellowpurple2504@gmail.com';

const programs = [
  {
    title: 'Mari Mengenal Angka',
    description: 'Kenali angka 1 sampai 10 melalui gambar dan suara.',
    image: '/img/mari mengenal angka.jpg',
    href: '/facility.html',
    link: 'Mulai belajar angka',
  },
  {
    title: 'Operator Aritmatika',
    description: 'Kenali tanda tambah, kurang, kali, dan bagi.',
    image: '/img/aritmatika.jpg',
    href: '/team.html',
    link: 'Lihat operator',
  },
  {
    title: 'Mari Berhitung',
    description: 'Berlatih operasi hitung dasar secara bertahap.',
    image: '/img/mari berhitung.jpg',
    href: '/call-to-action.html',
    link: 'Pilih latihan',
  },
];

const team = [
  { name: 'Dwi Rizki', image: '/img/dwi.jpg' },
  { name: 'Raisa Ammara', image: '/img/raisa.jpg' },
  { name: 'Rischa Fitria', image: '/img/rischa.jpg' },
  { name: 'Alisya Ardia', image: '/img/alisya.jpg' },
  { name: 'Siti Nahlah', image: '/img/bila.jpg' },
];

function PageIntro({ title, children }) {
  return (
    <section className="page-intro">
      <h1>{title}</h1>
      {children && <div className="page-intro-copy">{children}</div>}
    </section>
  );
}

function ProgramCards({ items = programs }) {
  return (
    <div className="program-grid">
      {items.map((program) => (
        <article className="program-card" key={program.title}>
          <a className="program-image-link" href={program.href} aria-label={program.title}>
            <img className="program-image" src={program.image} alt="" />
          </a>
          <div className="program-card-copy">
            <h3>{program.title}</h3>
            <p>{program.description}</p>
            <a className="text-link" href={program.href}>
              {program.link} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function HomeTeamPhoto() {
  const tiltPhoto = (event) => {
    if (
      event.pointerType !== 'mouse'
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.classList.add('is-tilting');
    event.currentTarget.style.setProperty('--tilt-x', `${-positionY * 5}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${positionX * 6}deg`);
  };

  const resetPhoto = (event) => {
    event.currentTarget.classList.remove('is-tilting');
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      className="about-preview-image home-team-photo"
      onPointerCancel={resetPhoto}
      onPointerLeave={resetPhoto}
      onPointerMove={tiltPhoto}
    >
      <img
        src="/img/bareng1.jpg"
        alt="Anggota tim Mari Belajar 123 duduk bersama saat berdiskusi"
      />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <section className="section section-soft">
        <div className="section-heading">
          <h2>Mulai dari langkah kecil</h2>
          <p>
            Materi angka dan berhitung disajikan dengan gambar, pilihan sederhana,
            serta audio yang bisa diputar kapan saja.
          </p>
        </div>
        <ProgramCards />
      </section>
      <section className="section about-preview">
        <HomeTeamPhoto />
        <div>
          <h2>Ruang belajar yang ramah dan inklusif</h2>
          <p>
            Mari Belajar 123 dirancang untuk mendukung anak dengan disleksia
            mengenal angka dan memahami matematika dasar melalui pengalaman
            belajar yang lebih visual dan mudah diikuti.
          </p>
          <a className="button button-outline" href="/about.html">Kenali kami</a>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro title="Belajar berbeda, hebat dengan cara kita">
        <p>
          Mari Belajar 123 adalah platform pembelajaran yang dirancang untuk
          mendukung anak-anak dengan disleksia. Kami ingin membantu menciptakan
          pengalaman belajar yang positif, sederhana, dan memberdayakan.
        </p>
        <p>
          Materi angka menggabungkan tampilan visual dengan audio agar anak dapat
          belajar sesuai ritme dan cara yang terasa nyaman bagi mereka.
        </p>
      </PageIntro>
      <section className="section team-section">
        <div className="section-heading">
          <h2>Orang-orang di balik proyek ini</h2>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <img className="team-portrait" src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>Tim pengembang</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function FeaturePage({ type }) {
  const isNumbers = type === 'numbers';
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
      <section className="section feature-layout">
        <img
          className="feature-image"
          src={isNumbers ? '/img/Frame 1.png' : '/img/aritmatika.jpg'}
          alt=""
        />
        <div className="feature-copy">
          <h2>{isNumbers ? 'Belajar sesuai ritme sendiri' : 'Empat operasi dasar'}</h2>
          <ul className="feature-list">
            {isNumbers ? (
              <>
                <li>Angka 1–10 dengan ilustrasi yang mudah dikenali.</li>
                <li>Tekan tombol audio untuk mendengar pelafalan angka.</li>
                <li>Gunakan tombol sebelumnya dan berikutnya tanpa batas waktu.</li>
              </>
            ) : (
              <>
                <li>Penjumlahan (+) dan pengurangan (−).</li>
                <li>Perkalian (×) dan pembagian (÷).</li>
                <li>Latihan dapat diulang jika ingin mencoba lagi.</li>
              </>
            )}
          </ul>
          <a
            className="button"
            href={isNumbers ? '/appointment.html' : '/testimonial.html'}
          >
            {isNumbers ? 'Mulai mengenal angka' : 'Lihat materi operator'}
          </a>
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

    setStatus(
      `Draf email akan ditujukan ke ${CONTACT_EMAIL}. Kirim melalui aplikasi email untuk menyampaikan pesan.`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Mari Belajar 123 — ${topic}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageIntro title="Kami siap mendengarkan">
        <p>
          Punya pertanyaan atau masukan tentang materi belajar? Tulis pesan di
          bawah ini. Draf email akan dialamatkan ke {CONTACT_EMAIL}; kamu tetap
          perlu mengirimnya melalui aplikasi email.
        </p>
      </PageIntro>
      <section className="section contact-layout">
        <div className="contact-copy">
          <h2>Ada yang ingin disampaikan?</h2>
          <p>
            Kami terbuka untuk pertanyaan tentang materi, saran agar pengalaman
            belajar lebih nyaman, dan masukan lainnya.
          </p>
          <p>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <ul className="contact-topics">
            <li>Pertanyaan tentang materi angka dan berhitung</li>
            <li>Saran tentang aksesibilitas dan kemudahan belajar</li>
            <li>Masukan untuk pengembangan Mari Belajar 123</li>
          </ul>
          <p className="contact-privacy">
            Draf hanya dikirim setelah kamu menekan tombol kirim di aplikasi
            email. Situs ini tidak menyimpan data dari formulir.
          </p>
        </div>
        <form className="contact-form" onSubmit={prepareEmail}>
          <div className="contact-field-row">
            <label>
              Nama
              <input autoComplete="name" name="name" required />
            </label>
            <label>
              Email untuk balasan
              <input autoComplete="email" name="email" required type="email" />
            </label>
          </div>
          <label>
            Topik pesan
            <select defaultValue="Pertanyaan umum" name="topic">
              <option>Pertanyaan umum</option>
              <option>Materi belajar</option>
              <option>Aksesibilitas</option>
              <option>Saran dan masukan</option>
            </select>
          </label>
          <label>
            Pesan
            <textarea name="message" required rows="6" />
          </label>
          <button className="button" type="submit">Buat draf email</button>
          <p className="contact-status" aria-live="polite" role="status">{status}</p>
        </form>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <PageIntro title="Yuk kembali belajar">
      <p>Alamat yang dibuka tidak tersedia. Kamu bisa kembali ke halaman utama.</p>
      <a className="button" href="/">Kembali ke beranda</a>
    </PageIntro>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a className="footer-brand" href="/">Mari Belajar 123</a>
          <p>Belajar angka dan berhitung dengan cara yang menyenangkan.</p>
        </div>
        <nav className="footer-links" aria-label="Navigasi footer">
          <a href="/about.html">Tentang kami</a>
          <a href="/facility.html">Mengenal angka</a>
          <a href="/team.html">Aritmatika</a>
          <a href="/contact.html">Kontak</a>
        </nav>
        <p className="credit">
          Template design by{' '}
          <a href="https://htmlcodex.com" target="_blank" rel="noreferrer">
            HTML Codex
          </a>
        </p>
      </div>
    </footer>
  );
}

function App() {
  const path = window.location.pathname.toLowerCase();

  useEffect(() => {
    document.title = 'Mari Belajar 123 — Belajar angka dan berhitung';
  }, []);

  let page;
  if (path === '/' || path === '/index.html') {
    page = <HomePage />;
  } else if (path === '/about.html') {
    page = <AboutPage />;
  } else if (path === '/facility.html') {
    page = <FeaturePage type="numbers" />;
  } else if (path === '/appointment.html') {
    page = <NumberLesson />;
  } else if (path === '/team.html') {
    page = <FeaturePage type="operators" />;
  } else if (path === '/testimonial.html') {
    page = <LearningPages />;
  } else if (path === '/call-to-action.html' || path === '/classes.html' || path === '/404.html') {
    page = <ArithmeticMenu />;
  } else if (path === '/pertambahan.html') {
    page = <ArithmeticLesson operation="addition" />;
  } else if (path === '/pengurangan.html') {
    page = <ArithmeticLesson operation="subtraction" />;
  } else if (path === '/perkalian.html') {
    page = <ArithmeticLesson operation="multiplication" />;
  } else if (path === '/pembagian.html') {
    page = <ArithmeticLesson operation="division" />;
  } else if (path === '/selamatop.html') {
    page = <SuccessPage />;
  } else if (path === '/contact.html') {
    page = <ContactPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content">{page}</main>
      <Footer />
    </div>
  );
}

export default App;
