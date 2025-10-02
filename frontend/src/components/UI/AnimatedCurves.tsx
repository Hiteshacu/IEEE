import React from 'react';
import { motion, Easing } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface AnimatedCurvesProps {
  variant?: 'hero' | 'section' | 'floating';
  className?: string;
}

const AnimatedCurves: React.FC<AnimatedCurvesProps> = ({ 
  variant = 'hero', 
  className = '' 
}) => {
  const { isDarkMode } = useTheme();

  const curveVariants = {
    hero: {
      paths: [
        "M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z",
        "M0,120 Q300,70 600,120 T1200,120 L1200,220 L0,220 Z",
        "M0,80 Q200,30 400,80 T800,80 L800,180 L0,180 Z"
      ],
      colors: isDarkMode 
        ? ['rgba(147, 197, 253, 0.1)', 'rgba(59, 130, 246, 0.15)', 'rgba(37, 99, 235, 0.1)']
        : ['rgba(59, 130, 246, 0.1)', 'rgba(37, 99, 235, 0.15)', 'rgba(29, 78, 216, 0.1)'],
      viewBox: "0 0 1000 200"
    },
    section: {
      paths: [
        "M0,50 Q150,20 300,50 T600,50 L600,100 L0,100 Z",
        "M0,60 Q200,30 400,60 T800,60 L800,110 L0,110 Z"
      ],
      colors: isDarkMode 
        ? ['rgba(147, 197, 253, 0.08)', 'rgba(59, 130, 246, 0.12)']
        : ['rgba(59, 130, 246, 0.08)', 'rgba(37, 99, 235, 0.12)'],
      viewBox: "0 0 600 100"
    },
    floating: {
      paths: [
        "M0,25 Q50,10 100,25 T200,25",
        "M0,35 Q75,15 150,35 T300,35",
        "M0,45 Q100,20 200,45 T400,45"
      ],
      colors: isDarkMode 
        ? ['rgba(147, 197, 253, 0.3)', 'rgba(59, 130, 246, 0.4)', 'rgba(37, 99, 235, 0.3)']
        : ['rgba(59, 130, 246, 0.3)', 'rgba(37, 99, 235, 0.4)', 'rgba(29, 78, 216, 0.3)'],
      viewBox: "0 0 400 70"
    }
  };

  const currentVariant = curveVariants[variant];

  const getAnimationProps = (waveIndex: number) => {
    const durations = [8, 12, 10];
    const delays = [0, 2, 4];
    
    return {
      animate: {
        d: currentVariant.paths
      },
      transition: {
        duration: durations[waveIndex] || 8,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: [0.4, 0, 0.6, 1] as const,
        delay: delays[waveIndex] || 0
      }
    };
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={currentVariant.viewBox}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="curveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={currentVariant.colors[0]} />
            <stop offset="50%" stopColor={currentVariant.colors[1]} />
            <stop offset="100%" stopColor={currentVariant.colors[0]} />
          </linearGradient>
          <linearGradient id="curveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={currentVariant.colors[1]} />
            <stop offset="50%" stopColor={currentVariant.colors[2] || currentVariant.colors[0]} />
            <stop offset="100%" stopColor={currentVariant.colors[1]} />
          </linearGradient>
          <linearGradient id="curveGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={currentVariant.colors[2] || currentVariant.colors[0]} />
            <stop offset="50%" stopColor={currentVariant.colors[0]} />
            <stop offset="100%" stopColor={currentVariant.colors[2] || currentVariant.colors[0]} />
          </linearGradient>
        </defs>

        {/* First Wave */}
        <motion.path
          d={currentVariant.paths[0]}
          fill="url(#curveGradient1)"
          {...getAnimationProps(0)}
        />

        {/* Second Wave */}
        {currentVariant.paths[1] && (
          <motion.path
            d={currentVariant.paths[1]}
            fill="url(#curveGradient2)"
            {...getAnimationProps(1)}
          />
        )}

        {/* Third Wave */}
        {currentVariant.paths[2] && (
          <motion.path
            d={currentVariant.paths[2]}
            fill="url(#curveGradient3)"
            {...getAnimationProps(2)}
          />
        )}
      </svg>
    </div>
  );
};

export default AnimatedCurves;
