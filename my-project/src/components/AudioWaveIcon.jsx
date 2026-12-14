import { motion } from 'framer-motion';

export default function AudioWaveIcon({ isPlaying = false, size = 18 }) {
  const bars = [
    { x: 3, baseY: 9, baseH: 6, activeH: [6, 14, 7] },
    { x: 8.5, baseY: 5, baseH: 14, activeH: [14, 6, 16] },
    { x: 14, baseY: 7, baseH: 10, activeH: [10, 16, 8] },
    { x: 19.5, baseY: 9, baseH: 6, activeH: [6, 12, 6] },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {bars.map((bar, index) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          width="2.6"
          rx="1.3"
          fill="currentColor"
          initial={{ y: bar.baseY, height: bar.baseH }}
          animate={
            isPlaying
              ? {
                  height: bar.activeH,
                  y: bar.activeH.map((h) => (24 - h) / 2),
                }
              : { y: bar.baseY, height: bar.baseH }
          }
          transition={
            isPlaying
              ? {
                  duration: 0.55,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  delay: index * 0.08,
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
        />
      ))}
    </svg>
  );
}
