import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const MorphingShapes: React.FC = () => {
  const { isDarkMode } = useTheme();

  const shapes = [
    {
      id: 'shape1',
      paths: [
        "M50,10 Q90,50 50,90 Q10,50 50,10",
        "M50,5 Q95,30 80,70 Q50,95 20,70 Q5,30 50,5",
        "M50,15 Q85,40 70,75 Q50,85 30,75 Q15,40 50,15",
        "M50,10 Q90,50 50,90 Q10,50 50,10"
      ],
      position: { top: '15%', left: '10%' },
      size: 100,
      duration: 12
    },
    {
      id: 'shape2',
      paths: [
        "M60,20 Q80,40 60,60 Q40,80 20,60 Q0,40 20,20 Q40,0 60,20",
        "M60,15 Q85,35 70,65 Q45,85 15,65 Q-5,35 15,15 Q40,-5 60,15",
        "M60,25 Q75,45 60,55 Q45,75 25,55 Q5,45 25,25 Q45,5 60,25",
        "M60,20 Q80,40 60,60 Q40,80 20,60 Q0,40 20,20 Q40,0 60,20"
      ],
      position: { top: '60%', right: '15%' },
      size: 80,
      duration: 16
    },
    {
      id: 'shape3',
      paths: [
        "M40,5 Q75,25 65,55 Q35,75 5,55 Q-5,25 25,5 Q35,-5 40,5",
        "M40,10 Q70,20 60,50 Q40,70 10,50 Q0,20 30,10 Q35,0 40,10",
        "M40,8 Q72,28 62,52 Q38,72 8,52 Q-2,28 28,8 Q33,-2 40,8",
        "M40,5 Q75,25 65,55 Q35,75 5,55 Q-5,25 25,5 Q35,-5 40,5"
      ],
      position: { bottom: '20%', left: '20%' },
      size: 70,
      duration: 14
    }
  ];

  const getGradientColors = (index: number) => {
    const colorSets = isDarkMode 
      ? [
          ['rgba(147, 197, 253, 0.3)', 'rgba(59, 130, 246, 0.1)'],
          ['rgba(59, 130, 246, 0.3)', 'rgba(37, 99, 235, 0.1)'],
          ['rgba(37, 99, 235, 0.3)', 'rgba(29, 78, 216, 0.1)']
        ]
      : [
          ['rgba(59, 130, 246, 0.2)', 'rgba(37, 99, 235, 0.05)'],
          ['rgba(37, 99, 235, 0.2)', 'rgba(29, 78, 216, 0.05)'],
          ['rgba(29, 78, 216, 0.2)', 'rgba(30, 64, 175, 0.05)']
        ];
    return colorSets[index % colorSets.length];
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {shapes.map((shape, index) => {
        const [color1, color2] = getGradientColors(index);
        
        return (
          <motion.div
            key={shape.id}
            className="absolute"
            style={{
              ...shape.position,
              width: shape.size,
              height: shape.size,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: shape.duration * 2,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: index * 3
            }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${shape.size} ${shape.size}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id={`morphGradient${shape.id}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={color1} />
                  <stop offset="100%" stopColor={color2} />
                </radialGradient>
                <filter id={`morphGlow${shape.id}`}>
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              <motion.path
                fill={`url(#morphGradient${shape.id})`}
                filter={`url(#morphGlow${shape.id})`}
                animate={{
                  d: shape.paths
                }}
                transition={{
                  duration: shape.duration,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: index * 2
                }}
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MorphingShapes;
