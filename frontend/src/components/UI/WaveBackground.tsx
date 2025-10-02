import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface WaveBackgroundProps {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

const WaveBackground: React.FC<WaveBackgroundProps> = ({ 
  intensity = 'medium', 
  className = '' 
}) => {
  const { isDarkMode } = useTheme();
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const intensityConfig = {
    low: { waves: 2, amplitude: 30, frequency: 0.02 },
    medium: { waves: 3, amplitude: 50, frequency: 0.015 },
    high: { waves: 4, amplitude: 70, frequency: 0.01 }
  };

  const config = intensityConfig[intensity];

  const generateWavePath = (waveIndex: number, time: number = 0) => {
    const { amplitude, frequency } = config;
    const points = [];
    const step = dimensions.width / 100;
    
    for (let x = 0; x <= dimensions.width; x += step) {
      const baseY = dimensions.height * 0.7;
      const waveOffset = waveIndex * 20;
      const timeOffset = time * (0.5 + waveIndex * 0.2);
      
      const y = baseY + 
        Math.sin((x * frequency) + timeOffset) * amplitude +
        Math.sin((x * frequency * 2) + timeOffset * 1.5) * (amplitude * 0.3) +
        waveOffset;
      
      points.push(`${x},${y}`);
    }
    
    return `M${points.join(' L')} L${dimensions.width},${dimensions.height} L0,${dimensions.height} Z`;
  };

  const colors = isDarkMode 
    ? [
        'rgba(147, 197, 253, 0.05)',
        'rgba(59, 130, 246, 0.08)',
        'rgba(37, 99, 235, 0.06)',
        'rgba(29, 78, 216, 0.04)'
      ]
    : [
        'rgba(59, 130, 246, 0.04)',
        'rgba(37, 99, 235, 0.06)',
        'rgba(29, 78, 216, 0.05)',
        'rgba(30, 64, 175, 0.03)'
      ];

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {Array.from({ length: config.waves }, (_, i) => (
            <linearGradient key={i} id={`waveGradient${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={colors[i]} stopOpacity="0" />
              <stop offset="50%" stopColor={colors[i]} stopOpacity="0.8" />
              <stop offset="100%" stopColor={colors[i]} stopOpacity="0.2" />
            </linearGradient>
          ))}
        </defs>

        {Array.from({ length: config.waves }, (_, i) => (
          <motion.path
            key={i}
            fill={`url(#waveGradient${i})`}
            animate={{
              d: [
                generateWavePath(i, 0),
                generateWavePath(i, Math.PI),
                generateWavePath(i, Math.PI * 2),
                generateWavePath(i, 0)
              ]
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: i * 2
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default WaveBackground;
