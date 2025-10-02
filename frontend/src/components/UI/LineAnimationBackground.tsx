import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const LineAnimationBackground: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const lineColor = isDarkMode ? 'rgba(147, 197, 253, 0.8)' : 'rgba(59, 130, 246, 0.6)';
  const accentColor = isDarkMode ? 'rgba(147, 197, 253, 1)' : 'rgba(59, 130, 246, 0.8)';

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        width={dimensions.width}
        height={dimensions.height}
        className="absolute inset-0"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor={accentColor} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Horizontal moving lines */}
        {Array.from({ length: 8 }, (_, i) => (
          <motion.line
            key={`h-line-${i}`}
            x1={-200}
            y1={dimensions.height * (0.1 + i * 0.1)}
            x2={dimensions.width + 200}
            y2={dimensions.height * (0.1 + i * 0.1)}
            stroke="url(#lineGradient)"
            strokeWidth="4"
            animate={{
              x1: [-200, dimensions.width + 200],
              x2: [dimensions.width + 200, dimensions.width + 400],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              delay: i * 1.5,
            }}
          />
        ))}

        {/* Vertical moving lines */}
        {Array.from({ length: 6 }, (_, i) => (
          <motion.line
            key={`v-line-${i}`}
            x1={dimensions.width * (0.15 + i * 0.15)}
            y1={-200}
            x2={dimensions.width * (0.15 + i * 0.15)}
            y2={dimensions.height + 200}
            stroke={lineColor}
            strokeWidth="3"
            animate={{
              y1: [-200, dimensions.height + 200],
              y2: [dimensions.height + 200, dimensions.height + 400],
            }}
            transition={{
              duration: 12 + i * 1.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              delay: i * 2,
            }}
          />
        ))}

        {/* Diagonal animated lines */}
        {Array.from({ length: 4 }, (_, i) => (
          <motion.line
            key={`d-line-${i}`}
            x1={-100}
            y1={dimensions.height * (0.2 + i * 0.2)}
            x2={dimensions.width + 100}
            y2={dimensions.height * (0.2 + i * 0.2) - 200}
            stroke={lineColor}
            strokeWidth="2"
            opacity={0.8}
            animate={{
              x1: [-100, dimensions.width + 100],
              x2: [dimensions.width + 100, dimensions.width + 300],
              y1: [dimensions.height * (0.2 + i * 0.2), dimensions.height * (0.2 + i * 0.2) + 100],
              y2: [dimensions.height * (0.2 + i * 0.2) - 200, dimensions.height * (0.2 + i * 0.2) - 100],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              delay: i * 2.5,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default LineAnimationBackground;
