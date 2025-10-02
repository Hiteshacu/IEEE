import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const MeshBackground: React.FC = () => {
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

  const gridSize = 50;
  const cols = Math.ceil(dimensions.width / gridSize);
  const rows = Math.ceil(dimensions.height / gridSize);

  const getNodeColor = (col: number, row: number, time: number) => {
    const distance = Math.sqrt(
      Math.pow(col - cols / 2, 2) + Math.pow(row - rows / 2, 2)
    );
    const wave = Math.sin(distance * 0.1 + time) * 0.5 + 0.5;
    
    if (isDarkMode) {
      return `rgba(147, 197, 253, ${0.1 + wave * 0.3})`;
    } else {
      return `rgba(59, 130, 246, ${0.05 + wave * 0.2})`;
    }
  };

  const getConnectionOpacity = (distance: number, time: number) => {
    const maxDistance = gridSize * 2;
    if (distance > maxDistance) return 0;
    
    const baseOpacity = 1 - (distance / maxDistance);
    const wave = Math.sin(time + distance * 0.01) * 0.3 + 0.7;
    
    return baseOpacity * wave * (isDarkMode ? 0.3 : 0.2);
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        width={dimensions.width}
        height={dimensions.height}
        className="absolute inset-0"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Animated connections */}
        <motion.g
          animate={{
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: [0.4, 0, 0.6, 1],
          }}
        >
          {Array.from({ length: rows }, (_, row) =>
            Array.from({ length: cols }, (_, col) => {
              const x = col * gridSize;
              const y = row * gridSize;
              
              // Connect to adjacent nodes
              const connections = [];
              
              // Right connection
              if (col < cols - 1) {
                const distance = gridSize;
                connections.push(
                  <motion.line
                    key={`${row}-${col}-right`}
                    x1={x}
                    y1={y}
                    x2={x + gridSize}
                    y2={y}
                    stroke={isDarkMode ? 'rgba(147, 197, 253, 0.2)' : 'rgba(59, 130, 246, 0.15)'}
                    strokeWidth="1"
                    filter="url(#glow)"
                    animate={{
                      opacity: [0.1, 0.4, 0.1],
                      strokeWidth: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                      duration: 6 + (row + col) * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: [0.4, 0, 0.6, 1],
                      delay: (row + col) * 0.1,
                    }}
                  />
                );
              }
              
              // Bottom connection
              if (row < rows - 1) {
                connections.push(
                  <motion.line
                    key={`${row}-${col}-bottom`}
                    x1={x}
                    y1={y}
                    x2={x}
                    y2={y + gridSize}
                    stroke={isDarkMode ? 'rgba(147, 197, 253, 0.2)' : 'rgba(59, 130, 246, 0.15)'}
                    strokeWidth="1"
                    filter="url(#glow)"
                    animate={{
                      opacity: [0.1, 0.4, 0.1],
                      strokeWidth: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                      duration: 6 + (row + col) * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: [0.4, 0, 0.6, 1],
                      delay: (row + col) * 0.1 + 1,
                    }}
                  />
                );
              }
              
              return connections;
            })
          )}
        </motion.g>

        {/* Animated nodes */}
        {Array.from({ length: rows }, (_, row) =>
          Array.from({ length: cols }, (_, col) => {
            const x = col * gridSize;
            const y = row * gridSize;
            
            return (
              <motion.circle
                key={`${row}-${col}`}
                cx={x}
                cy={y}
                r="2"
                fill={isDarkMode ? 'rgba(147, 197, 253, 0.4)' : 'rgba(59, 130, 246, 0.3)'}
                filter="url(#glow)"
                animate={{
                  r: [1, 3, 1],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 4 + (row + col) * 0.05,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: [0.4, 0, 0.6, 1],
                  delay: (row + col) * 0.05,
                }}
              />
            );
          })
        )}

        {/* Flowing wave effect */}
        <motion.g
          animate={{
            transform: [
              'translateX(0px) translateY(0px)',
              'translateX(20px) translateY(-10px)',
              'translateX(-10px) translateY(15px)',
              'translateX(0px) translateY(0px)',
            ],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: [0.4, 0, 0.6, 1],
          }}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <motion.path
              key={i}
              d={`M0,${dimensions.height * (0.2 + i * 0.15)} Q${dimensions.width * 0.25},${dimensions.height * (0.1 + i * 0.15)} ${dimensions.width * 0.5},${dimensions.height * (0.2 + i * 0.15)} T${dimensions.width},${dimensions.height * (0.2 + i * 0.15)}`}
              stroke={isDarkMode ? `rgba(147, 197, 253, ${0.1 - i * 0.01})` : `rgba(59, 130, 246, ${0.08 - i * 0.01})`}
              strokeWidth="1"
              fill="none"
              filter="url(#glow)"
              animate={{
                opacity: [0.1, 0.3, 0.1],
                strokeWidth: [0.5, 2, 0.5],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                repeatType: "reverse",
                ease: [0.4, 0, 0.6, 1],
                delay: i * 1.5,
              }}
            />
          ))}
        </motion.g>
      </svg>
    </div>
  );
};

export default MeshBackground;
