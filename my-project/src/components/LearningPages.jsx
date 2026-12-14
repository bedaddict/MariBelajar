import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiRotateCcw, FiVolume2 } from 'react-icons/fi';
import { AppLink } from './AppRouter';
import AudioWaveIcon from './AudioWaveIcon';
import MontessoriMedalSvg from './MontessoriMedalSvg';
import { useQuizSounds } from '../hooks/useQuizSounds';

const NUMBER_CELEBRATION_SOUND = '/sounds/11.MP3';
const QUIZ_LENGTH = 5;

const numberLessons = [
  { value: 1, word: 'Satu', image: 'satu.png', color: '#1d56c8' },
  { value: 2, word: 'Dua', image: 'dua.png', color: '#e45032' },
  { value: 3, word: 'Tiga', image: 'tiga.png', color: '#f0ad1a' },
  { value: 4, word: 'Empat', image: 'empat.png', color: '#178254' },
  { value: 5, word: 'Lima', image: 'lima.png', color: '#5a45c6' },
  { value: 6, word: 'Enam', image: 'enam.png', color: '#1d56c8' },
  { value: 7, word: 'Tujuh', image: 'tujuh.png', color: '#e45032' },
  { value: 8, word: 'Delapan', image: 'delapan.png', color: '#f0ad1a' },
  { value: 9, word: 'Sembilan', image: 'sembilan.png', color: '#178254' },
  { value: 10, word: 'Sepuluh', images: ['satu.png', 'nol.png'], color: '#5a45c6' },
];

const operations = [
  {
    key: 'addition',
    title: 'Penjumlahan',
    readAs: 'Dibaca: Tambah / Plus',
    subtitle: 'Tanda tambah dipakai saat kita menggabungkan dua kelompok benda agar jumlahnya bertambah.',
    menuSummary: 'Gabungkan dua kelompok balok dan temukan jumlah totalnya dalam 5 soal acak.',
    finishTitle: 'Yeyy! Kamu makin jago menjumlahkan!',
    finishCopy: 'Lima soal penjumlahan berhasil kamu selesaikan dengan hebat. Siap mencoba kombinasi angka baru?',
    symbol: '+',
    href: '/pertambahan.html',
    accent: '#1d56c8',
    soft: '#e7effe',
    ink: '#143f96',
    introExample: { a: 3, b: 2, result: 5, caption: '3 balok biru digabung 2 balok kuning menjadi 5' },
    examples: [
      { expression: '2 + 1 = 3', note: 'Dua ditambah satu sama dengan tiga' },
      { expression: '3 + 2 = 5', note: 'Tiga ditambah dua sama dengan lima' },
    ],
    questionPool: [
      { a: 1, b: 2, text: '1 + 2', answer: 3, choices: [2, 3, 4] },
      { a: 2, b: 2, text: '2 + 2', answer: 4, choices: [3, 4, 5] },
      { a: 3, b: 2, text: '3 + 2', answer: 5, choices: [4, 5, 6] },
      { a: 4, b: 2, text: '4 + 2', answer: 6, choices: [5, 6, 7] },
      { a: 4, b: 3, text: '4 + 3', answer: 7, choices: [6, 7, 8] },
      { a: 5, b: 3, text: '5 + 3', answer: 8, choices: [7, 8, 9] },
      { a: 5, b: 4, text: '5 + 4', answer: 9, choices: [8, 9, 10] },
      { a: 6, b: 4, text: '6 + 4', answer: 10, choices: [8, 9, 10] },
      { a: 3, b: 3, text: '3 + 3', answer: 6, choices: [5, 6, 7] },
    ],
  },
  {
    key: 'subtraction',
    title: 'Pengurangan',
    readAs: 'Dibaca: Kurang / Minus',
    subtitle: 'Tanda kurang dipakai saat kita mengambil sebagian benda untuk melihat berapa yang tersisa.',
    menuSummary: 'Hitung sisa balok setelah sebagian diambil lewat 5 soal acak yang tenang.',
    finishTitle: 'Hebat! Latihan pengurangan selesai!',
    finishCopy: 'Kamu sudah teliti menghitung sisa dari setiap soal. Coba lagi kapan saja untuk mengasah ketelitianmu.',
    symbol: '−',
    href: '/pengurangan.html',
    accent: '#e45032',
    soft: '#fdebe6',
    ink: '#7a2110',
    introExample: { a: 6, b: 2, result: 4, caption: '6 balok diambil 2 balok, tersisa 4 balok' },
    examples: [
      { expression: '5 − 2 = 3', note: 'Lima dikurangi dua sama dengan tiga' },
      { expression: '6 − 2 = 4', note: 'Enam dikurangi dua sama dengan empat' },
    ],
    questionPool: [
      { a: 4, b: 1, text: '4 − 1', answer: 3, choices: [2, 3, 4] },
      { a: 5, b: 2, text: '5 − 2', answer: 3, choices: [2, 3, 4] },
      { a: 6, b: 2, text: '6 − 2', answer: 4, choices: [3, 4, 5] },
      { a: 7, b: 3, text: '7 − 3', answer: 4, choices: [3, 4, 5] },
      { a: 8, b: 3, text: '8 − 3', answer: 5, choices: [4, 5, 6] },
      { a: 9, b: 4, text: '9 − 4', answer: 5, choices: [4, 5, 6] },
      { a: 7, b: 2, text: '7 − 2', answer: 5, choices: [4, 5, 6] },
      { a: 8, b: 2, text: '8 − 2', answer: 6, choices: [5, 6, 7] },
      { a: 9, b: 2, text: '9 − 2', answer: 7, choices: [6, 7, 8] },
    ],
  },
  {
    key: 'multiplication',
    title: 'Perkalian',
    readAs: 'Dibaca: Kali',
    subtitle: 'Tanda kali adalah cara cepat menjumlahkan kelompok benda yang jumlahnya sama.',
    menuSummary: 'Jumlahkan kelompok balok yang sama banyak melalui 5 soal acak bertahap.',
    finishTitle: 'Keren! Semua soal perkalian tuntas!',
    finishCopy: 'Menghitung kelompok angka jadi makin mudah untukmu. Yuk coba lagi dengan urutan soal yang berbeda.',
    symbol: '×',
    href: '/perkalian.html',
    accent: '#f0ad1a',
    soft: '#fef4d6',
    ink: '#614100',
    introExample: { a: 2, b: 3, result: 6, caption: '2 kelompok, masing-masing 3 balok, totalnya 6' },
    examples: [
      { expression: '2 × 2 = 4', note: 'Dua kelompok berisi dua balok sama dengan empat' },
      { expression: '2 × 3 = 6', note: 'Dua kelompok berisi tiga balok sama dengan enam' },
    ],
    questionPool: [
      { a: 2, b: 1, text: '2 × 1', answer: 2, choices: [1, 2, 3] },
      { a: 2, b: 2, text: '2 × 2', answer: 4, choices: [3, 4, 6] },
      { a: 2, b: 3, text: '2 × 3', answer: 6, choices: [4, 6, 8] },
      { a: 2, b: 4, text: '2 × 4', answer: 8, choices: [6, 8, 10] },
      { a: 2, b: 5, text: '2 × 5', answer: 10, choices: [8, 9, 10] },
      { a: 3, b: 2, text: '3 × 2', answer: 6, choices: [5, 6, 8] },
      { a: 3, b: 3, text: '3 × 3', answer: 9, choices: [6, 8, 9] },
      { a: 4, b: 2, text: '4 × 2', answer: 8, choices: [6, 8, 9] },
    ],
  },
  {
    key: 'division',
    title: 'Pembagian',
    readAs: 'Dibaca: Bagi',
    subtitle: 'Tanda bagi dipakai untuk membagi benda secara adil ke dalam kelompok yang sama banyak.',
    menuSummary: 'Bagi kumpulan balok ke beberapa wadah sama rata dalam 5 soal acak.',
    finishTitle: 'Luar biasa! Latihan pembagian beres!',
    finishCopy: 'Kamu berhasil membagi setiap kelompok sama banyak dengan tepat. Mau coba tantangan soal baru?',
    symbol: '÷',
    href: '/pembagian.html',
    accent: '#5a45c6',
    soft: '#eeeafd',
    ink: '#2f2078',
    introExample: { a: 8, b: 2, result: 4, caption: '8 balok dibagi rata ke 2 wadah, tiap wadah berisi 4' },
    examples: [
      { expression: '4 ÷ 2 = 2', note: 'Empat dibagi dua sama dengan dua' },
      { expression: '8 ÷ 2 = 4', note: 'Delapan dibagi dua sama dengan empat' },
    ],
    questionPool: [
      { a: 4, b: 2, text: '4 ÷ 2', answer: 2, choices: [1, 2, 3] },
      { a: 6, b: 2, text: '6 ÷ 2', answer: 3, choices: [2, 3, 4] },
      { a: 8, b: 2, text: '8 ÷ 2', answer: 4, choices: [2, 3, 4] },
      { a: 10, b: 2, text: '10 ÷ 2', answer: 5, choices: [4, 5, 6] },
      { a: 6, b: 3, text: '6 ÷ 3', answer: 2, choices: [2, 3, 4] },
      { a: 9, b: 3, text: '9 ÷ 3', answer: 3, choices: [2, 3, 4] },
      { a: 8, b: 4, text: '8 ÷ 4', answer: 2, choices: [2, 3, 4] },
      { a: 12, b: 3, text: '12 ÷ 3', answer: 4, choices: [3, 4, 5] },
    ],
  },
];

const tenFrameSlots = Array.from({ length: 10 }, (_, idx) => idx);

function pickRandomQuestions(pool, count = QUIZ_LENGTH) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function useAudioPlayer() {
  const audioRef = useRef(null);
  const [audioError, setAudioError] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => () => audioRef.current?.pause(), []);

  const play = useCallback(async (source, { silentOnAutoplayBlock = false } = {}) => {
    setAudioError('');
    audioRef.current?.pause();
    const audio = new Audio(source);
    audioRef.current = audio;
    setIsPlaying(true);
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
    try {
      await audio.play();
    } catch (error) {
      setIsPlaying(false);
      if (!silentOnAutoplayBlock) {
        setAudioError(
          `Audio tidak dapat diputar${error instanceof Error ? `: ${error.message}` : '.'}`,
        );
      }
    }
  }, []);

  return { audioError, isPlaying, play };
}

function CelebrationBurst({ active }) {
  if (!active) return null;
  const rays = [
    { angle: 0, color: '#1d56c8', dist: 62 },
    { angle: 45, color: '#f0ad1a', dist: 56 },
    { angle: 90, color: '#178254', dist: 64 },
    { angle: 135, color: '#e45032', dist: 58 },
    { angle: 180, color: '#5a45c6', dist: 62 },
    { angle: 225, color: '#f0ad1a', dist: 54 },
    { angle: 270, color: '#178254', dist: 64 },
    { angle: 315, color: '#1d56c8', dist: 58 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="-80 -80 160 160"
      style={{
        position: 'absolute',
        top: 16,
        right: 16,
        width: 112,
        height: 112,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {rays.map((ray, i) => {
        const rad = (ray.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * ray.dist;
        const ty = Math.sin(rad) * ray.dist;
        return (
          <motion.circle
            key={ray.angle}
            cx={0}
            cy={0}
            r={i % 2 === 0 ? 6 : 4.5}
            fill={ray.color}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: tx, y: ty, scale: [0, 1.2, 0.8], opacity: [1, 1, 0] }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: i * 0.02 }}
          />
        );
      })}
    </svg>
  );
}

function MathManipulative({ operationKey, a, b, caption }) {
  if (operationKey === 'addition') {
    return (
      <div className="manipulative-box">
        <p className="manipulative-label">
          {caption || `Visual balok hitung: ${a} balok biru + ${b} balok kuning`}
        </p>
        <div className="manipulative-groups" aria-label={`${a} balok ditambah ${b} balok`}>
          <div className="manipulative-tray">
            {Array.from({ length: a }, (_, i) => (
              <motion.span
                key={`a-${a}-${b}-${i}`}
                className="manipulative-block"
                style={{ background: 'var(--cobalt)' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22, delay: i * 0.04 }}
              />
            ))}
          </div>
          <span className="manipulative-op-sign" aria-hidden="true">+</span>
          <div className="manipulative-tray">
            {Array.from({ length: b }, (_, i) => (
              <motion.span
                key={`b-${a}-${b}-${i}`}
                className="manipulative-block"
                style={{ background: 'var(--marigold)' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22, delay: 0.14 + i * 0.04 }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (operationKey === 'subtraction') {
    const remaining = a - b;
    return (
      <div className="manipulative-box">
        <p className="manipulative-label">
          {caption || `Visual balok hitung: ${a} balok, lalu ${b} balok diambil`}
        </p>
        <div className="manipulative-groups" aria-label={`${a} balok dikurangi ${b} balok`}>
          <div className="manipulative-tray">
            {Array.from({ length: a }, (_, i) => {
              const removed = i >= remaining;
              return (
                <motion.span
                  key={`s-${a}-${b}-${i}`}
                  className={`manipulative-block${removed ? ' is-removed' : ''}`}
                  style={{ background: 'var(--coral)' }}
                  initial={{ scale: 0 }}
                  animate={{ scale: removed ? 0.84 : 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24, delay: i * 0.04 }}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (operationKey === 'multiplication') {
    return (
      <div className="manipulative-box">
        <p className="manipulative-label">
          {caption || `Visual balok hitung: ${a} kelompok, masing-masing ${b} balok`}
        </p>
        <div className="manipulative-groups" aria-label={`${a} kelompok berisi ${b} balok`}>
          {Array.from({ length: a }, (_, group) => (
            <div key={`mg-${a}-${b}-${group}`} className="manipulative-tray">
              {Array.from({ length: b }, (_, i) => (
                <motion.span
                  key={`m-${group}-${i}`}
                  className="manipulative-block"
                  style={{ background: 'var(--marigold)' }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                    delay: group * 0.12 + i * 0.04,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const perGroup = Math.max(1, Math.floor(a / b));
  return (
    <div className="manipulative-box">
      <p className="manipulative-label">
        {caption || `Visual balok hitung: ${a} balok dibagi rata ke ${b} wadah`}
      </p>
      <div className="manipulative-groups" aria-label={`${a} balok dibagi ${b} wadah sama banyak`}>
        {Array.from({ length: b }, (_, group) => (
          <div key={`dg-${a}-${b}-${group}`} className="manipulative-tray">
            {Array.from({ length: perGroup }, (_, i) => (
              <motion.span
                key={`d-${group}-${i}`}
                className="manipulative-block"
                style={{ background: 'var(--berry)' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 22,
                  delay: group * 0.12 + i * 0.04,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PageHeading({ title, children }) {
  return (
    <div className="lesson-header-center">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
  }),
};

/* Mengenal Angka: satu-satunya halaman dengan audio pelafalan & suara perayaan angka */
export function NumberLesson() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { audioError, isPlaying, play } = useAudioPlayer();
  const isComplete = index === numberLessons.length;
  const number = numberLessons[index];

  const goTo = (nextIndex) => {
    setDirection(nextIndex >= index ? 1 : -1);
    setIndex(nextIndex);
    if (nextIndex === numberLessons.length) {
      play(NUMBER_CELEBRATION_SOUND, { silentOnAutoplayBlock: true });
    }
  };

  return (
    <section className="lesson-shell">
      <div className="container">
        <PageHeading title="Ayo belajar angka bersama!">
          Tekan angka atau tombol suara untuk mendengar pelafalannya. Kamu bisa memilih angka mana saja.
        </PageHeading>

        <div className="number-stepper-bar" role="group" aria-label="Pilih angka 1 sampai 10">
          {numberLessons.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.value}
                type="button"
                className={`stepper-pill${active ? ' is-active' : ''}`}
                onClick={() => goTo(idx)}
                aria-pressed={active}
              >
                {active && (
                  <motion.span
                    layoutId="lesson-number-pill"
                    className="stepper-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span>{item.value}</span>
              </button>
            );
          })}
        </div>

        <div className="lesson-stage-card" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            {isComplete ? (
              <motion.div
                key="complete"
                className="completion-stage"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <CelebrationBurst active />
                <MontessoriMedalSvg accent="#1d56c8" secondary="#f0ad1a" />
                <h2>Belajar angka 1 sampai 10 selesai!</h2>
                <p>Kamu hebat! Semua angka dari satu sampai sepuluh sudah dipelajari.</p>
                <AppLink className="btn btn-primary" href="/testimonial.html">
                  <span>Kenali operator aritmatika</span>
                  <FiArrowRight size={17} aria-hidden="true" />
                </AppLink>
              </motion.div>
            ) : (
              <motion.div
                key={number.value}
                className="number-lesson-grid"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.button
                  type="button"
                  className="number-art-stage"
                  onClick={() => play(`/audio/${number.value}.mp3`)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`Dengarkan pelafalan angka ${number.word}`}
                >
                  {(number.images || [number.image]).map((image) => (
                    <img
                      src={`/img/${image}`}
                      alt={`Ilustrasi angka ${number.word}`}
                      key={image}
                    />
                  ))}
                </motion.button>

                <div className="number-detail-col">
                  <p className="number-progress-meta tabular-nums">
                    Angka {index + 1} dari {numberLessons.length}
                  </p>
                  <h2>{number.word}</h2>

                  <div
                    className="ten-frame-tray"
                    role="img"
                    aria-label={`Papan hitung berisi ${number.value} manik`}
                  >
                    {tenFrameSlots.map((slotIndex) => {
                      const filled = slotIndex < number.value;
                      return (
                        <div key={slotIndex} className="ten-frame-slot">
                          {filled && (
                            <motion.span
                              className="ten-frame-bead"
                              style={{ background: number.color }}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                type: 'spring',
                                stiffness: 460,
                                damping: 24,
                                delay: slotIndex * 0.03,
                              }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => play(`/audio/${number.value}.mp3`)}
                      aria-label={`Dengarkan pelafalan angka ${number.word}`}
                    >
                      {isPlaying ? <AudioWaveIcon isPlaying size={18} /> : <FiVolume2 size={18} aria-hidden="true" />}
                      <span>Dengarkan angka {number.value}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {audioError && (
            <p className="audio-error-banner" role="alert">
              {audioError}
            </p>
          )}
        </div>

        <div className="lesson-nav-bar">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => goTo(Math.max(0, index - 1))}
            disabled={index === 0}
          >
            <FiArrowLeft size={18} aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          {isComplete ? (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => goTo(0)}
            >
              <FiRotateCcw size={17} aria-hidden="true" />
              <span>Ulangi dari awal</span>
            </button>
          ) : (
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => goTo(Math.min(numberLessons.length, index + 1))}
            >
              <span>Berikutnya</span>
              <FiArrowRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* Operator Aritmatika: Pengenalan Lambang (+, −, ×, ÷) */
export default function OperatorsLesson() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const isComplete = index === operations.length;
  const currentOp = operations[index];

  const goTo = (nextIndex) => {
    setDirection(nextIndex >= index ? 1 : -1);
    setIndex(nextIndex);
  };

  return (
    <section className="lesson-shell">
      <div className="container">
        <PageHeading title="Kenali lambang operator aritmatika">
          Pelajari bentuk, cara membaca, dan fungsi setiap tanda berhitung sebelum mulai latihan soal.
        </PageHeading>

        <div className="number-stepper-bar" role="group" aria-label="Pilih operator aritmatika">
          {operations.map((op, idx) => {
            const active = idx === index;
            return (
              <button
                key={op.key}
                type="button"
                className={`stepper-pill${active ? ' is-active' : ''}`}
                onClick={() => goTo(idx)}
                aria-pressed={active}
                aria-label={op.title}
                style={{ minWidth: 64, fontSize: '1.25rem' }}
              >
                {active && (
                  <motion.span
                    layoutId="operator-stepper-pill"
                    className="stepper-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span>{op.symbol}</span>
              </button>
            );
          })}
        </div>

        <div className="lesson-stage-card" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            {isComplete ? (
              <motion.div
                key="op-complete"
                className="completion-stage"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <CelebrationBurst active />
                <MontessoriMedalSvg accent="#e45032" secondary="#f0ad1a" />
                <h2>Selamat! Kamu berhasil mengenal semua operator</h2>
                <p>
                  Sekarang kamu sudah mengenal tanda tambah (+), kurang (−), kali (×),
                  dan bagi (÷). Siap mencoba latihan berhitung?
                </p>
                <AppLink className="btn btn-primary" href="/call-to-action.html">
                  <span>Mulai latihan berhitung</span>
                  <FiArrowRight size={18} aria-hidden="true" />
                </AppLink>
              </motion.div>
            ) : (
              <motion.div
                key={currentOp.key}
                className="arithmetic-grid"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="arithmetic-visual-stack">
                  <div
                    className="operator-symbol-hero"
                    style={{
                      background: currentOp.soft,
                      borderColor: `${currentOp.accent}33`,
                    }}
                  >
                    <motion.span
                      className="operator-giant-glyph"
                      style={{ color: currentOp.accent }}
                      initial={{ scale: 0.8, rotate: -6 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    >
                      {currentOp.symbol}
                    </motion.span>
                    <span className="operator-read-badge" style={{ color: currentOp.ink }}>
                      {currentOp.readAs}
                    </span>
                  </div>

                  <MathManipulative
                    operationKey={currentOp.key}
                    a={currentOp.introExample.a}
                    b={currentOp.introExample.b}
                    caption={currentOp.introExample.caption}
                  />
                </div>

                <div className="number-detail-col">
                  <p className="number-progress-meta tabular-nums">
                    Operator {index + 1} dari {operations.length}
                  </p>
                  <h2>{currentOp.title}</h2>
                  <p style={{ color: 'var(--ink-soft)', marginBottom: 4 }}>
                    {currentOp.subtitle}
                  </p>

                  <div className="operator-examples-list">
                    {currentOp.examples.map((ex) => (
                      <div key={ex.expression} className="operator-example-row">
                        <span style={{ fontSize: '1.15rem', color: currentOp.ink }}>
                          {ex.expression}
                        </span>
                        <span style={{ fontSize: '0.84rem', fontWeight: 400, color: 'var(--ink-soft)' }}>
                          {ex.note}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lesson-nav-bar">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => goTo(Math.max(0, index - 1))}
            disabled={index === 0}
          >
            <FiArrowLeft size={18} aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          {isComplete ? (
            <button className="btn btn-ghost" type="button" onClick={() => goTo(0)}>
              <FiRotateCcw size={17} aria-hidden="true" />
              <span>Ulangi pengenalan</span>
            </button>
          ) : (
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => goTo(Math.min(operations.length, index + 1))}
            >
              <span>{index === operations.length - 1 ? 'Selesai mengenal' : 'Operator berikutnya'}</span>
              <FiArrowRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* Mari Berhitung: Menu Latihan Soal */
export function ArithmeticMenu() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginBottom: 12 }}>
            Pilih latihan berhitung
          </h1>
          <p>
            Uji pemahamanmu dengan 5 soal acak di setiap sesi. Tidak ada batas waktu
            dan setiap kali kembali kamu akan mendapat urutan soal yang baru.
          </p>
        </div>
        <div className="operations-grid">
          {operations.map((operation, idx) => (
            <motion.div
              key={operation.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <AppLink className="operation-tile" href={operation.href}>
                <div
                  className="operation-tile-art"
                  style={{ background: operation.soft, border: `1px solid ${operation.accent}2a` }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '4.2rem',
                      fontWeight: 800,
                      lineHeight: 1,
                      color: operation.accent,
                    }}
                    aria-hidden="true"
                  >
                    {operation.symbol}
                  </span>
                </div>
                <div className="operation-tile-body">
                  <h2>Latihan {operation.title}</h2>
                  <p>{operation.menuSummary}</p>
                  <span className="text-action-link">
                    <span>Mulai latihan</span>
                    <FiArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </AppLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Mari Berhitung: 5 Soal Acak, Perayaan Yeyy hanya di soal paling akhir */
export function ArithmeticLesson({ operation: operationKey }) {
  const operation = operations.find((item) => item.key === operationKey) || operations[0];
  const [questions] = useState(() => pickRandomQuestions(operation.questionPool, QUIZ_LENGTH));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [wrongPulse, setWrongPulse] = useState(0);
  const { playCorrect, playWrong, playConfetti } = useQuizSounds();

  const currentQuestion = questions[questionIndex];
  const isCorrect = selected === currentQuestion.answer;
  const isLastQuestion = questionIndex === questions.length - 1;
  const showFinalCelebration = isLastQuestion && isCorrect;

  const chooseAnswer = (answer) => {
    setSelected(answer);
    if (answer === currentQuestion.answer) {
      if (isLastQuestion) {
        playConfetti();
      } else {
        playCorrect();
      }
    } else {
      setWrongPulse((count) => count + 1);
      playWrong();
    }
  };

  const handleNextQuestion = () => {
    setQuestionIndex((idx) => idx + 1);
    setSelected(null);
    setWrongPulse(0);
  };

  return (
    <section className="lesson-shell">
      <div className="container">
        <PageHeading title={`Latihan ${operation.title}`}>
          Amati balok visual di samping, lalu pilih jawaban yang tepat.
        </PageHeading>

        <div className="lesson-stage-card">
          <CelebrationBurst active={showFinalCelebration} />

          <div className="arithmetic-grid">
            <div className="arithmetic-visual-stack">
              <div
                className="operator-symbol-hero"
                style={{
                  minHeight: 148,
                  padding: 20,
                  background: operation.soft,
                  borderColor: `${operation.accent}33`,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '3.2rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    color: operation.accent,
                  }}
                >
                  {currentQuestion.text}
                </span>
                <span className="operator-read-badge tabular-nums" style={{ color: operation.ink }}>
                  Soal {questionIndex + 1} dari {questions.length}
                </span>
              </div>

              <MathManipulative
                operationKey={operation.key}
                a={currentQuestion.a}
                b={currentQuestion.b}
              />
            </div>

            <div>
              <div
                className="quiz-progress-pills"
                aria-label={`Progres soal ${questionIndex + 1} dari ${questions.length}`}
              >
                {questions.map((q, idx) => (
                  <span
                    key={q.text}
                    className={`quiz-dot${idx < questionIndex || (idx === questionIndex && isCorrect) ? ' is-done' : idx === questionIndex ? ' is-current' : ''}`}
                  />
                ))}
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  color: 'var(--ink-muted)',
                  marginBottom: 4,
                }}
              >
                Berapa hasilnya?
              </p>

              <div className="math-equation-display" aria-label={`Soal ${currentQuestion.text}`}>
                <span>{currentQuestion.text} =</span>
                <motion.span
                  key={isCorrect ? `solved-${questionIndex}` : `open-${questionIndex}`}
                  className={`math-answer-slot${isCorrect ? ' is-solved' : ''}`}
                  initial={{ scale: 0.82 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 22 }}
                >
                  {isCorrect ? currentQuestion.answer : '?'}
                </motion.span>
              </div>

              <motion.div
                key={`choices-${questionIndex}-${wrongPulse}`}
                className="answer-choices-row"
                role="group"
                aria-label="Pilihan jawaban"
                animate={
                  wrongPulse > 0 && !isCorrect
                    ? { x: [0, -6, 6, -4, 4, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.34 }}
              >
                {currentQuestion.choices.map((answer) => {
                  const isSelected = selected === answer;
                  const stateClass = isSelected
                    ? answer === currentQuestion.answer
                      ? ' is-correct'
                      : ' is-wrong'
                    : '';
                  return (
                    <motion.button
                      key={answer}
                      type="button"
                      className={`answer-choice-btn${stateClass}`}
                      onClick={() => chooseAnswer(answer)}
                      aria-pressed={isSelected}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {answer}
                    </motion.button>
                  );
                })}
              </motion.div>

              <AnimatePresence mode="wait">
                {selected !== null && (
                  <motion.p
                    key={isCorrect ? `correct-${questionIndex}` : `wrong-${selected}`}
                    className={`feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`}
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {showFinalCelebration
                      ? 'Yeyy, kamu berhasil menyelesaikan semua 5 soal! Hebat sekali!'
                      : isCorrect
                        ? 'Benar! Lanjut ke soal berikutnya.'
                        : 'Belum tepat. Tidak apa-apa, coba lagi.'}
                  </motion.p>
                )}
              </AnimatePresence>

              {isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {isLastQuestion ? (
                    <AppLink className="btn btn-primary" href={`/selamatop.html?op=${operation.key}`}>
                      <span>Selesai</span>
                      <FiArrowRight size={18} aria-hidden="true" />
                    </AppLink>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNextQuestion}
                    >
                      <span>Soal berikutnya</span>
                      <FiArrowRight size={18} aria-hidden="true" />
                    </button>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="lesson-nav-bar">
          <AppLink className="btn btn-secondary" href="/call-to-action.html">
            <FiArrowLeft size={18} aria-hidden="true" />
            <span>Pilih latihan lain</span>
          </AppLink>
          <AppLink className="text-action-link" href="/testimonial.html">
            <span>Pelajari ulang lambang operator</span>
            <FiArrowRight size={17} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}

export function SuccessPage() {
  const params = new URLSearchParams(window.location.search);
  const opKey = params.get('op');
  const operation = operations.find((item) => item.key === opKey);

  const heading = operation?.finishTitle || 'Yeyy! Terus semangat belajar!';
  const copy = operation?.finishCopy
    || 'Setiap latihan adalah langkah baru. Coba lagi untuk mendapatkan urutan soal baru.';
  const retryHref = operation?.href || '/pertambahan.html';
  const accent = operation?.accent || '#178254';

  return (
    <section className="lesson-shell">
      <div className="container">
        <motion.div
          className="lesson-stage-card completion-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <CelebrationBurst active />
          <MontessoriMedalSvg accent={accent} secondary="#f0ad1a" />
          <h1>{heading}</h1>
          <p>{copy}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <AppLink className="btn btn-secondary" href={retryHref}>
              <FiRotateCcw size={17} aria-hidden="true" />
              <span>Kerjakan soal kembali</span>
            </AppLink>
            <AppLink className="btn btn-primary" href="/call-to-action.html">
              <span>Pilih latihan lain</span>
              <FiArrowRight size={18} aria-hidden="true" />
            </AppLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
