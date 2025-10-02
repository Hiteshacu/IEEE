import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const AnimatedBackground: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const lightColors = [
    'rgba(59, 130, 246, 0.8)',   // Blue
    'rgba(147, 51, 234, 0.7)',   // Purple
    'rgba(236, 72, 153, 0.6)',   // Pink
    'rgba(59, 130, 246, 0.9)',   // Blue
    'rgba(16, 185, 129, 0.7)',   // Emerald
  ];

  const darkColors = [
    'rgba(30, 64, 175, 0.9)',    // Dark Blue
    'rgba(88, 28, 135, 0.8)',    // Dark Purple
    'rgba(157, 23, 77, 0.7)',    // Dark Pink
    'rgba(30, 64, 175, 0.8)',    // Dark Blue
    'rgba(6, 95, 70, 0.8)',      // Dark Emerald
  ];

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base Gradient */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `linear-gradient(45deg, ${colors[0]}, ${colors[1]})`,
            `linear-gradient(135deg, ${colors[1]}, ${colors[2]})`,
            `linear-gradient(225deg, ${colors[2]}, ${colors[3]})`,
            `linear-gradient(315deg, ${colors[3]}, ${colors[0]})`,
            `linear-gradient(45deg, ${colors[0]}, ${colors[1]})`,
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "loop",
          ease: [0.4, 0, 0.6, 1],
        }}
      />

      {/* Moving Gradient Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, ${colors[4]} 0%, transparent 50%)`,
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: [0.4, 0, 0.6, 1],
        }}
      />

      {/* Animated Mesh Gradient */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `conic-gradient(from 0deg at 20% 30%, ${colors[0]} 0deg, transparent 60deg, ${colors[1]} 120deg, transparent 180deg, ${colors[2]} 240deg, transparent 300deg, ${colors[0]} 360deg)`,
            `conic-gradient(from 90deg at 80% 70%, ${colors[1]} 0deg, transparent 60deg, ${colors[2]} 120deg, transparent 180deg, ${colors[3]} 240deg, transparent 300deg, ${colors[1]} 360deg)`,
            `conic-gradient(from 180deg at 50% 50%, ${colors[2]} 0deg, transparent 60deg, ${colors[3]} 120deg, transparent 180deg, ${colors[0]} 240deg, transparent 300deg, ${colors[2]} 360deg)`,
            `conic-gradient(from 270deg at 30% 80%, ${colors[3]} 0deg, transparent 60deg, ${colors[0]} 120deg, transparent 180deg, ${colors[1]} 240deg, transparent 300deg, ${colors[3]} 360deg)`,
            `conic-gradient(from 0deg at 20% 30%, ${colors[0]} 0deg, transparent 60deg, ${colors[1]} 120deg, transparent 180deg, ${colors[2]} 240deg, transparent 300deg, ${colors[0]} 360deg)`,
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "loop",
          ease: [0.4, 0, 0.6, 1],
        }}
        style={{ opacity: 0.4 }}
      />

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
