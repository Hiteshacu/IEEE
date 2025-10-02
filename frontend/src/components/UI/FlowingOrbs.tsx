import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const FlowingOrbs: React.FC = () => {
  const { isDarkMode } = useTheme();

  const orbs = [
    {
      id: 1,
      size: 200,
      position: { top: '5%', left: '5%' },
      duration: 30,
      delay: 0,
      blur: 40,
    },
    {
      id: 2,
      size: 150,
      position: { top: '15%', right: '10%' },
      duration: 25,
      delay: 5,
      blur: 35,
    },
    {
      id: 3,
      size: 180,
      position: { bottom: '20%', left: '15%' },
      duration: 35,
      delay: 10,
      blur: 45,
    },
    {
      id: 4,
      size: 120,
      position: { bottom: '10%', right: '20%' },
      duration: 20,
      delay: 15,
      blur: 30,
    },
    {
      id: 5,
      size: 160,
      position: { top: '40%', left: '60%' },
      duration: 28,
      delay: 20,
      blur: 38,
    },
  ];

  const getOrbColors = (index: number) => {
    const lightGradients = [
      'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(147, 51, 234, 0.2) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, rgba(59, 130, 246, 0.2) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, rgba(236, 72, 153, 0.2) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, rgba(16, 185, 129, 0.2) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(245, 158, 11, 0.2) 50%, transparent 100%)',
    ];

    const darkGradients = [
      'radial-gradient(circle, rgba(30, 64, 175, 0.6) 0%, rgba(88, 28, 135, 0.3) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(157, 23, 77, 0.6) 0%, rgba(30, 64, 175, 0.3) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(6, 95, 70, 0.6) 0%, rgba(157, 23, 77, 0.3) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(146, 64, 14, 0.6) 0%, rgba(6, 95, 70, 0.3) 50%, transparent 100%)',
      'radial-gradient(circle, rgba(88, 28, 135, 0.6) 0%, rgba(146, 64, 14, 0.3) 50%, transparent 100%)',
    ];

    const gradients = isDarkMode ? darkGradients : lightGradients;
    return gradients[index % gradients.length];
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, index) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full"
          style={{
            ...orb.position,
            width: orb.size,
            height: orb.size,
            background: getOrbColors(index),
            filter: `blur(${orb.blur}px)`,
          }}
          animate={{
            x: [0, 100, -50, 80, 0],
            y: [0, -80, 60, -40, 0],
            scale: [1, 1.3, 0.7, 1.1, 1],
            opacity: [0.3, 0.7, 0.4, 0.8, 0.3],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1],
            delay: orb.delay,
          }}
        />
      ))}

      {/* Additional smaller floating orbs */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`small-orb-${i}`}
          className="absolute rounded-full"
          style={{
            width: 40 + (i * 10),
            height: 40 + (i * 10),
            background: getOrbColors(i),
            filter: `blur(${15 + (i * 3)}px)`,
            top: `${10 + (i * 10)}%`,
            left: `${5 + (i * 12)}%`,
          }}
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 20, 0],
            scale: [0.5, 1, 0.3, 0.5],
            opacity: [0.2, 0.5, 0.1, 0.2],
          }}
          transition={{
            duration: 15 + (i * 2),
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1],
            delay: i * 3,
          }}
        />
      ))}
    </div>
  );
};

export default FlowingOrbs;
