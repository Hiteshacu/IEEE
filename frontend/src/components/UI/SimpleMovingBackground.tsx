import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const SimpleMovingBackground: React.FC = () => {
  const { isDarkMode } = useTheme();

  const baseGradient = isDarkMode 
    ? 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 50%, #1e40af 100%)'
    : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)';

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base animated gradient */}
      <motion.div
        className="absolute inset-0"
        style={{ background: baseGradient }}
        animate={{
          background: isDarkMode ? [
            'linear-gradient(135deg, #1e3a8a 0%, #3730a3 50%, #1e40af 100%)',
            'linear-gradient(225deg, #3730a3 0%, #1e40af 50%, #1e3a8a 100%)',
            'linear-gradient(315deg, #1e40af 0%, #1e3a8a 50%, #3730a3 100%)',
            'linear-gradient(45deg, #1e3a8a 0%, #3730a3 50%, #1e40af 100%)',
          ] : [
            'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
            'linear-gradient(225deg, #8b5cf6 0%, #06b6d4 50%, #3b82f6 100%)',
            'linear-gradient(315deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)',
            'linear-gradient(45deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
          ]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "loop",
          ease: [0.4, 0, 0.6, 1] as const,
        }}
      />

      {/* Moving geometric shapes */}
      <div className="absolute inset-0">
        {/* Large moving circles */}
        {Array.from({ length: 3 }, (_, i) => (
          <motion.div
            key={`large-circle-${i}`}
            className="absolute rounded-full"
            style={{
              width: 300 + i * 100,
              height: 300 + i * 100,
              background: isDarkMode 
                ? `radial-gradient(circle, rgba(147, 197, 253, 0.1) 0%, transparent 70%)`
                : `radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)`,
              top: `${10 + i * 30}%`,
              left: `${-10 + i * 40}%`,
            }}
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -80, 40, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              repeatType: "loop",
              ease: [0.4, 0, 0.6, 1] as const,
              delay: i * 3,
            }}
          />
        ))}

        {/* Floating rectangles */}
        {Array.from({ length: 4 }, (_, i) => (
          <motion.div
            key={`rect-${i}`}
            className="absolute"
            style={{
              width: 150 + i * 50,
              height: 8,
              background: isDarkMode 
                ? `linear-gradient(90deg, transparent, rgba(147, 197, 253, 0.3), transparent)`
                : `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)`,
              top: `${20 + i * 15}%`,
              right: `${-20 + i * 10}%`,
              borderRadius: '4px',
            }}
            animate={{
              x: [-200, window.innerWidth + 200],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
              delay: i * 2,
            }}
          />
        ))}

        {/* Small floating dots */}
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute rounded-full"
            style={{
              width: 12 + i * 4,
              height: 12 + i * 4,
              background: isDarkMode 
                ? 'rgba(147, 197, 253, 0.4)'
                : 'rgba(255, 255, 255, 0.4)',
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "loop",
              ease: [0.4, 0, 0.6, 1] as const,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Subtle overlay for depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle at 30% 70%, rgba(30, 58, 138, 0.3) 0%, transparent 50%)'
            : 'radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
        }}
      />
    </div>
  );
};

export default SimpleMovingBackground;
