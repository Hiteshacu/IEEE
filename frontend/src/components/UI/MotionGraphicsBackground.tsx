import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const MotionGraphicsBackground: React.FC = () => {
  const { isDarkMode } = useTheme();

  const primaryColor = isDarkMode ? 'rgba(147, 197, 253, 0.15)' : 'rgba(59, 130, 246, 0.1)';
  const secondaryColor = isDarkMode ? 'rgba(196, 181, 253, 0.1)' : 'rgba(147, 51, 234, 0.08)';
  const accentColor = isDarkMode ? 'rgba(147, 197, 253, 0.3)' : 'rgba(59, 130, 246, 0.2)';

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Moving rectangles */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`rect-${i}`}
          className="absolute"
          style={{
            width: 200 + i * 50,
            height: 4,
            background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)`,
            top: `${15 + i * 12}%`,
            left: '-250px',
          }}
          animate={{
            x: [0, window.innerWidth + 500],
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

      {/* Floating circles */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`circle-${i}`}
          className="absolute rounded-full border"
          style={{
            width: 60 + i * 20,
            height: 60 + i * 20,
            borderColor: accentColor,
            borderWidth: '1px',
            top: `${10 + i * 10}%`,
            left: `${5 + i * 12}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1] as const,
            delay: i * 1.8,
          }}
        />
      ))}

      {/* Animated triangles */}
      {Array.from({ length: 4 }, (_, i) => (
        <motion.div
          key={`triangle-${i}`}
          className="absolute"
          style={{
            width: 0,
            height: 0,
            borderLeft: '20px solid transparent',
            borderRight: '20px solid transparent',
            borderBottom: `40px solid ${secondaryColor}`,
            top: `${20 + i * 20}%`,
            right: `${10 + i * 15}%`,
          }}
          animate={{
            y: [0, -50, 0],
            rotate: [0, 120, 240, 360],
            scale: [1, 1.3, 0.8, 1],
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1] as const,
            delay: i * 2.5,
          }}
        />
      ))}

      {/* Pulsing dots */}
      {Array.from({ length: 12 }, (_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute rounded-full"
          style={{
            width: 8,
            height: 8,
            backgroundColor: accentColor,
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1] as const,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="connectGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor={accentColor} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        
        {Array.from({ length: 5 }, (_, i) => (
          <motion.path
            key={`path-${i}`}
            d={`M${i * 200},${100 + i * 80} Q${200 + i * 150},${50 + i * 60} ${400 + i * 200},${120 + i * 70}`}
            stroke="url(#connectGradient)"
            strokeWidth="2"
            fill="none"
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + i * 1.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: [0.4, 0, 0.6, 1] as const,
              delay: i * 2,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default MotionGraphicsBackground;
