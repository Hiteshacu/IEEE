import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const VisibleLineAnimation: React.FC = () => {
  const { isDarkMode } = useTheme();

  const lineColor = isDarkMode ? '#60a5fa' : '#3b82f6'; // Solid blue color
  const glowColor = isDarkMode ? '#93c5fd' : '#60a5fa';

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large horizontal moving lines */}
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={`big-line-${i}`}
          className="absolute h-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${lineColor}, transparent)`,
            width: '400px',
            top: `${20 + i * 15}%`,
            left: '-400px',
            boxShadow: `0 0 20px ${glowColor}`,
          }}
          animate={{
            x: [0, window.innerWidth + 800],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Vertical scanning lines */}
      {Array.from({ length: 3 }, (_, i) => (
        <motion.div
          key={`scan-line-${i}`}
          className="absolute w-1"
          style={{
            background: `linear-gradient(180deg, transparent, ${lineColor}, transparent)`,
            height: '100vh',
            left: `${30 + i * 25}%`,
            top: '-100vh',
            boxShadow: `0 0 15px ${glowColor}`,
          }}
          animate={{
            y: [0, window.innerHeight * 2],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: i * 2,
          }}
        />
      ))}

      {/* Diagonal sweeping lines */}
      {Array.from({ length: 3 }, (_, i) => (
        <motion.div
          key={`diagonal-${i}`}
          className="absolute"
          style={{
            width: '2px',
            height: '300px',
            background: `linear-gradient(180deg, transparent, ${lineColor}, transparent)`,
            transform: 'rotate(45deg)',
            transformOrigin: 'center',
            top: `${10 + i * 30}%`,
            left: '-150px',
            boxShadow: `0 0 10px ${glowColor}`,
          }}
          animate={{
            x: [0, window.innerWidth + 300],
            rotate: [45, 45],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: i * 3,
          }}
        />
      ))}

      {/* Pulsing grid lines */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" className="opacity-30">
          {/* Horizontal grid */}
          {Array.from({ length: 10 }, (_, i) => (
            <motion.line
              key={`grid-h-${i}`}
              x1="0"
              y1={`${i * 10}%`}
              x2="100%"
              y2={`${i * 10}%`}
              stroke={lineColor}
              strokeWidth="1"
              animate={{
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: [0.4, 0, 0.6, 1] as const,
                delay: i * 0.2,
              }}
            />
          ))}
          
          {/* Vertical grid */}
          {Array.from({ length: 12 }, (_, i) => (
            <motion.line
              key={`grid-v-${i}`}
              x1={`${i * 8.33}%`}
              y1="0"
              x2={`${i * 8.33}%`}
              y2="100%"
              stroke={lineColor}
              strokeWidth="1"
              animate={{
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: [0.4, 0, 0.6, 1] as const,
                delay: i * 0.3,
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export default VisibleLineAnimation;
