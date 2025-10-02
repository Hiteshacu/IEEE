import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const FloatingCurves: React.FC = () => {
  const { isDarkMode } = useTheme();

  const curves = [
    {
      id: 1,
      path: "M10,50 Q50,10 90,50 Q130,90 170,50",
      size: { width: 180, height: 100 },
      position: { top: '10%', left: '5%' },
      duration: 15,
      delay: 0
    },
    {
      id: 2,
      path: "M20,40 Q60,80 100,40 Q140,0 180,40",
      size: { width: 200, height: 80 },
      position: { top: '20%', right: '10%' },
      duration: 18,
      delay: 3
    },
    {
      id: 3,
      path: "M15,60 Q45,20 75,60 Q105,100 135,60",
      size: { width: 150, height: 120 },
      position: { bottom: '25%', left: '8%' },
      duration: 12,
      delay: 6
    },
    {
      id: 4,
      path: "M25,30 Q65,70 105,30 Q145,90 185,30",
      size: { width: 210, height: 120 },
      position: { bottom: '15%', right: '5%' },
      duration: 20,
      delay: 9
    },
    {
      id: 5,
      path: "M30,45 Q70,5 110,45 Q150,85 190,45",
      size: { width: 220, height: 90 },
      position: { top: '50%', left: '50%' },
      duration: 16,
      delay: 12
    }
  ];

  const getColor = (index: number) => {
    const colors = isDarkMode 
      ? [
          'rgba(147, 197, 253, 0.2)',
          'rgba(59, 130, 246, 0.25)',
          'rgba(37, 99, 235, 0.2)',
          'rgba(29, 78, 216, 0.15)',
          'rgba(30, 64, 175, 0.2)'
        ]
      : [
          'rgba(59, 130, 246, 0.15)',
          'rgba(37, 99, 235, 0.2)',
          'rgba(29, 78, 216, 0.15)',
          'rgba(30, 64, 175, 0.1)',
          'rgba(37, 99, 235, 0.18)'
        ];
    return colors[index % colors.length];
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {curves.map((curve, index) => (
        <motion.div
          key={curve.id}
          className="absolute"
          style={{
            ...curve.position,
            width: curve.size.width,
            height: curve.size.height,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: curve.duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
            delay: curve.delay,
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${curve.size.width} ${curve.size.height}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id={`floatingGradient${curve.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={getColor(index)} />
                <stop offset="50%" stopColor={getColor((index + 1) % 5)} />
                <stop offset="100%" stopColor={getColor(index)} />
              </linearGradient>
              <filter id={`glow${curve.id}`}>
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <motion.path
              d={curve.path}
              stroke={`url(#floatingGradient${curve.id})`}
              strokeWidth="3"
              fill="none"
              filter={`url(#glow${curve.id})`}
              animate={{
                pathLength: [0, 1, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: curve.duration * 0.8,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
                delay: curve.delay + 2,
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingCurves;
