import { useEffect, useRef, useState } from 'react';

const numberLessons = [
  { value: 1, word: 'Satu', image: 'satu.png' },
  { value: 2, word: 'Dua', image: 'dua.png' },
  { value: 3, word: 'Tiga', image: 'tiga.png' },
  { value: 4, word: 'Empat', image: 'empat.png' },
  { value: 5, word: 'Lima', image: 'lima.png' },
  { value: 6, word: 'Enam', image: 'enam.png' },
  { value: 7, word: 'Tujuh', image: 'tujuh.png' },
  { value: 8, word: 'Delapan', image: 'delapan.png' },
  { value: 9, word: 'Sembilan', image: 'sembilan.png' },
  { value: 10, word: 'Sepuluh', images: ['satu.png', 'nol.png'] },
];

const operations = [
  {
    key: 'addition',
    title: 'Penjumlahan',
    symbol: '+',
    image: '/img/penjumlahan.png',
    lessonImage: '/img/op penjumlahan.png',
    href: '/pertambahan.html',
    question: '3 + 2',
    answer: 5,
    choices: [4, 5, 6],
  },
  {
    key: 'subtraction',
    title: 'Pengurangan',
    symbol: '−',
    image: '/img/pengurangan.png',
    lessonImage: '/img/op pengurangan.png',
    href: '/pengurangan.html',
    question: '6 − 2',
    answer: 4,
    choices: [3, 4, 5],
  },
  {
    key: 'multiplication',
    title: 'Perkalian',
    symbol: '×',
    image: '/img/perkalian.png',
    lessonImage: '/img/op perkalian.png',
    href: '/perkalian.html',
    question: '2 × 3',
    answer: 6,
    choices: [4, 6, 8],
  },
  {
    key: 'division',
    title: 'Pembagian',
    symbol: '÷',
    image: '/img/pembagian.png',
    lessonImage: '/img/op pembagian.png',
    href: '/pembagian.html',
    question: '8 ÷ 2',
    answer: 4,
    choices: [2, 3, 4],
  },
];

function useAudioPlayer() {
  const audioRef = useRef(null);
  const [audioError, setAudioError] = useState('');

  useEffect(() => () => audioRef.current?.pause(), []);

  const play = async (source) => {
    setAudioError('');
    audioRef.current?.pause();
    const audio = new Audio(source);
    audioRef.current = audio;
    try {
      await audio.play();
    } catch (error) {
      setAudioError(
        `Audio tidak dapat diputar${error instanceof Error ? `: ${error.message}` : '.'}`,
      );
    }
  };

  return { audioError, play };
}

function PageHeading({ title, children }) {
  return (
    <div className="lesson-heading">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

export function NumberLesson() {
  const [index, setIndex] = useState(0);
  const { audioError, play } = useAudioPlayer();
  const isComplete = index === numberLessons.length;
  const number = numberLessons[index];

  return (
    <section className="lesson-page">
      <PageHeading title="Ayo belajar angka bersama!">
        Tekan angka untuk mendengar cara menyebutkannya. Gunakan panah untuk berpindah.
      </PageHeading>
      <div className="number-lesson-card" aria-live="polite">
        {isComplete ? (
          <div className="completion-content">
            <img src="/img/berhasilangka.png" alt="Ilustrasi berhasil mengenal angka" />
            <h2>Belajar angka 1 sampai 10 selesai</h2>
            <button className="button" type="button" onClick={() => play('/sounds/11.MP3')}>
              Dengarkan pesan semangat
            </button>
          </div>
        ) : (
          <>
            <div className={`number-art${number.images ? ' number-art-pair' : ''}`}>
              {(number.images || [number.image]).map((image) => (
                <img
                  src={`/img/${image}`}
                  alt={`Ilustrasi angka ${number.word}`}
                  key={image}
                />
              ))}
            </div>
            <p className="number-count">Angka {index + 1} dari {numberLessons.length}</p>
            <h2>{number.word}</h2>
            <button
              className="button"
              type="button"
              onClick={() => play(`/audio/${number.value}.mp3`)}
              aria-label={`Dengarkan pelafalan angka ${number.word}`}
            >
              Dengarkan angka {number.value}
            </button>
          </>
        )}
        {audioError && <p className="audio-error" role="alert">{audioError}</p>}
      </div>
      <div className="lesson-controls">
        <button
          className="button button-outline"
          type="button"
          onClick={() => setIndex((current) => Math.max(0, current - 1))}
          disabled={index === 0}
        >
          ← Sebelumnya
        </button>
        {isComplete ? (
          <button className="text-link" type="button" onClick={() => setIndex(0)}>
            Ulangi dari awal
          </button>
        ) : (
          <button
            className="button"
            type="button"
            onClick={() => setIndex((current) => Math.min(numberLessons.length, current + 1))}
          >
            Berikutnya →
          </button>
        )}
      </div>
    </section>
  );
}

export function ArithmeticMenu() {
  return (
    <section className="section">
      <div className="section-heading">
        <h1>Pilih latihan yang ingin dicoba</h1>
        <p>Mulai dari satu operasi. Tidak ada batas waktu dan latihan bisa diulang.</p>
      </div>
      <div className="operation-grid">
        {operations.map((operation) => (
          <a className="operation-card" href={operation.href} key={operation.key}>
            <img src={operation.image} alt="" />
            <span className="operation-symbol" aria-hidden="true">{operation.symbol}</span>
            <h2>{operation.title}</h2>
            <span className="text-link">Mulai latihan →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function OperatorsLesson() {
  return (
    <section className="section">
      <div className="section-heading">
        <h1>Kenali tanda-tanda berhitung</h1>
        <p>Pilih salah satu operasi untuk melihat contoh dan mencoba latihan.</p>
      </div>
      <div className="operator-grid">
        {operations.map((operation) => (
          <a className="operator-card" href={operation.href} key={operation.key}>
            <span className="operator-symbol">{operation.symbol}</span>
            <img src={operation.image} alt="" />
            <h2>{operation.title}</h2>
            <span className="text-link">Lihat contoh →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ArithmeticLesson({ operation: operationKey }) {
  const operation = operations.find((item) => item.key === operationKey);
  const [selected, setSelected] = useState(null);
  const { audioError, play } = useAudioPlayer();
  const isCorrect = selected === operation.answer;

  const chooseAnswer = (answer) => {
    setSelected(answer);
    if (answer === operation.answer) {
      play(`/audio/${answer}.mp3`);
    }
  };

  return (
    <section className="lesson-page">
      <PageHeading title={operation.title}>
        Lihat contoh, lalu pilih jawaban yang menurutmu tepat.
      </PageHeading>
      <div className="arithmetic-card">
        <img src={operation.lessonImage} alt={`Ilustrasi ${operation.title.toLowerCase()}`} />
        <div className="arithmetic-question">
          <p className="question-prompt">Berapa hasilnya?</p>
          <p className="math-problem" aria-label={`Soal ${operation.question}`}>
            {operation.question} = <span>?</span>
          </p>
          <div className="answer-options" role="group" aria-label="Pilihan jawaban">
            {operation.choices.map((answer) => (
              <button
                className={`answer-button${selected === answer ? ' selected' : ''}`}
                type="button"
                key={answer}
                onClick={() => chooseAnswer(answer)}
                aria-pressed={selected === answer}
              >
                {answer}
              </button>
            ))}
          </div>
          {selected !== null && (
            <p className={`answer-feedback${isCorrect ? ' correct' : ''}`} role="status">
              {isCorrect ? 'Benar! Hebat, teruskan belajar.' : 'Belum tepat. Tidak apa-apa, coba lagi.'}
            </p>
          )}
          {audioError && <p className="audio-error" role="alert">{audioError}</p>}
          {isCorrect && (
            <a className="button" href="/selamatop.html">Lihat pesan semangat</a>
          )}
        </div>
      </div>
      <div className="lesson-controls">
        <a className="button button-outline" href="/testimonial.html">← Semua operator</a>
        <a className="text-link" href="/call-to-action.html">Pilih latihan lain</a>
      </div>
    </section>
  );
}

export function SuccessPage() {
  return (
    <section className="lesson-page">
      <div className="number-lesson-card completion-content">
        <img src="/img/berhasilop.png" alt="Ilustrasi berhasil belajar operator aritmatika" />
        <h1>Terus semangat belajar</h1>
        <p>Setiap latihan adalah langkah baru. Kamu boleh mencoba lagi kapan saja.</p>
        <a className="button" href="/call-to-action.html">Pilih latihan berikutnya</a>
      </div>
    </section>
  );
}
