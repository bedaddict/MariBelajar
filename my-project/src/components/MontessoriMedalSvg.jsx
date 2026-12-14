import { motion } from 'framer-motion';

export default function MontessoriMedalSvg({ accent = '#1d56c8', secondary = '#f0ad1a' }) {
  return (
    <motion.svg
      width="172"
      height="172"
      viewBox="0 0 180 180"
      fill="none"
      role="img"
      aria-label="Medali penghargaan bintang Montessori"
      initial={{ scale: 0.85, rotate: -6 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
    >
      {/* Warm circular halo */}
      <circle cx="90" cy="86" r="68" fill="#fef4d6" />
      <circle cx="90" cy="86" r="54" fill="#ffffff" stroke="#e9e0ce" strokeWidth="2" />

      {/* Ribbon tails */}
      <path d="M64 124 L50 166 L72 156 L84 168 L90 132 Z" fill={accent} />
      <path d="M116 124 L130 166 L108 156 L96 168 L90 132 Z" fill="#178254" />

      {/* Medal base */}
      <circle cx="90" cy="86" r="46" fill={secondary} />
      <circle cx="90" cy="86" r="38" fill="#f7c84d" stroke="#ffffff" strokeWidth="3" />

      {/* Center Star */}
      <motion.path
        d="M90 58 L97.5 74.5 L115.5 76.5 L102 88.5 L105.8 106.5 L90 97.5 L74.2 106.5 L78 88.5 L64.5 76.5 L82.5 74.5 Z"
        fill="#ffffff"
        initial={{ scale: 0.7 }}
        animate={{ scale: [0.95, 1.06, 1] }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Tactile floating dots */}
      <circle cx="28" cy="54" r="6" fill={accent} />
      <circle cx="154" cy="48" r="5" fill="#e45032" />
      <circle cx="148" cy="118" r="7" fill="#178254" />
      <circle cx="32" cy="116" r="5" fill="#5a45c6" />
    </motion.svg>
  );
}
