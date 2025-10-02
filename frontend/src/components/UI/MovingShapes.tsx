import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const MovingShapes: React.FC = () => {
  const { isDarkMode } = useTheme();

  const shapes = [
    {
      id: 1,
      type: 'circle',
      size: 120,
      position: { top: '10%', left: '10%' },
      duration: 20,
      delay: 0,
    },
    {
      id: 2,
      type: 'square',
      size: 80,
      position: { top: '20%', right: '15%' },
      duration: 25,
      delay: 3,
    },
    {
      id: 3,
      type: 'triangle',
      size: 100,
      position: { bottom: '30%', left: '20%' },
      duration: 18,
      delay: 6,
    },
    {
      id: 4,
      type: 'hexagon',
      size: 90,
      position: { bottom: '20%', right: '10%' },
      duration: 22,
      delay: 9,
    },
    {
      id: 5,
      type: 'circle',
      size: 60,
      position: { top: '50%', left: '50%' },
      duration: 15,
      delay: 12,
    },
    {
      id: 6,
      type: 'diamond',
      size: 70,
      position: { top: '70%', right: '30%' },
      duration: 28,
      delay: 15,
    },
  ];

  const getShapeColor = (index: number) => {
    const lightColors = [
      'rgba(59, 130, 246, 0.1)',
      'rgba(147, 51, 234, 0.1)',
      'rgba(236, 72, 153, 0.1)',
      'rgba(16, 185, 129, 0.1)',
      'rgba(245, 158, 11, 0.1)',
      'rgba(239, 68, 68, 0.1)',
    ];

    const darkColors = [
      'rgba(147, 197, 253, 0.15)',
      'rgba(196, 181, 253, 0.15)',
      'rgba(251, 207, 232, 0.15)',
      'rgba(110, 231, 183, 0.15)',
      'rgba(252, 211, 77, 0.15)',
      'rgba(252, 165, 165, 0.15)',
    ];

    const colors = isDarkMode ? darkColors : lightColors;
    return colors[index % colors.length];
  };

  const getBorderColor = (index: number) => {
    const lightColors = [
      'rgba(59, 130, 246, 0.3)',
      'rgba(147, 51, 234, 0.3)',
      'rgba(236, 72, 153, 0.3)',
      'rgba(16, 185, 129, 0.3)',
      'rgba(245, 158, 11, 0.3)',
      'rgba(239, 68, 68, 0.3)',
    ];

    const darkColors = [
      'rgba(147, 197, 253, 0.4)',
      'rgba(196, 181, 253, 0.4)',
      'rgba(251, 207, 232, 0.4)',
      'rgba(110, 231, 183, 0.4)',
      'rgba(252, 211, 77, 0.4)',
      'rgba(252, 165, 165, 0.4)',
    ];

    const colors = isDarkMode ? darkColors : lightColors;
    return colors[index % colors.length];
  };

  const renderShape = (shape: typeof shapes[0], index: number) => {
    const baseProps = {
      className: "absolute",
      style: {
        ...shape.position,
        width: shape.size,
        height: shape.size,
        background: getShapeColor(index),
        border: `2px solid ${getBorderColor(index)}`,
        backdropFilter: 'blur(10px)',
      },
      animate: {
        x: [0, 50, -30, 0],
        y: [0, -40, 30, 0],
        rotate: [0, 180, 360],
        scale: [1, 1.2, 0.8, 1],
      },
      transition: {
        duration: shape.duration,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: [0.4, 0, 0.6, 1] as const,
        delay: shape.delay,
      },
    };

    switch (shape.type) {
      case 'circle':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            style={{
              ...baseProps.style,
              borderRadius: '50%',
            }}
          />
        );

      case 'square':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            style={{
              ...baseProps.style,
              borderRadius: '12px',
            }}
          />
        );

      case 'triangle':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            style={{
              ...baseProps.style,
              background: 'transparent',
              border: 'none',
              width: 0,
              height: 0,
              borderLeft: `${shape.size / 2}px solid transparent`,
              borderRight: `${shape.size / 2}px solid transparent`,
              borderBottom: `${shape.size}px solid ${getBorderColor(index)}`,
            }}
          />
        );

      case 'hexagon':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            style={{
              ...baseProps.style,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            }}
          />
        );

      case 'diamond':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            style={{
              ...baseProps.style,
              clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => renderShape(shape, index))}
    </div>
  );
};

export default MovingShapes;
