'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Playful branded background pattern for header
 * Based on "prijsfavoriet" and "bonus" promotional theme
 *
 * Design approach:
 * - Subtle repeating pattern like promotional wrapping paper
 * - Icons and text at low opacity as decorative elements
 * - Positioned absolutely behind header content
 * - Uses Price & Promo brand colors
 */

export default function HeaderPattern() {
  // Create a repeating watermark pattern across the entire header
  // Multiple rows and columns for full coverage
  const createRepeatingPattern = () => {
    const patterns = [];
    const keywords = [
      { icon: '⭐', text: 'prijsfavoriet' },
      { icon: '🎁', text: 'bonus' },
      { icon: '💰', text: 'deal' },
      { icon: '💎', text: 'top' },
      { icon: '✨', text: 'special' },
    ];

    // Create 3 rows with multiple columns for full watermark coverage
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const keyword = keywords[(row * 6 + col) % keywords.length];
        patterns.push({
          icon: keyword.icon,
          text: keyword.text,
          x: `${(col * 18) + 5}%`,
          y: `${(row * 40) + 15}%`,
          rotation: (row + col) % 2 === 0 ? -12 : 12,
          delay: (row * 6 + col) * 0.03,
        });
      }
    }

    return patterns;
  };

  const patternElements = createRepeatingPattern();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient overlay for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(0,173,230,0.03) 0%, rgba(255,195,0,0.02) 100%)',
        }}
      />

      {/* Pattern elements */}
      {patternElements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{
            opacity: [0, 0.08, 0.08],
            scale: [0.8, 0.95, 0.95],
            rotate: element.rotation,
          }}
          transition={{
            duration: 1.2,
            delay: element.delay,
            ease: 'easeOut',
          }}
          className="absolute"
          style={{
            left: element.x,
            top: element.y,
            transform: `translate(-50%, -50%) rotate(${element.rotation}deg)`,
          }}
        >
          {/* Sticker-style badge */}
          <div
            className="relative"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))',
            }}
          >
            {/* Badge background - watermark style */}
            <div
              className="px-3 py-1.5 rounded-full font-bold text-xs whitespace-nowrap flex items-center gap-1.5"
              style={{
                background: index % 3 === 0
                  ? 'rgba(0,173,230,0.08)'
                  : index % 3 === 1
                  ? 'rgba(255,195,0,0.08)'
                  : 'rgba(255,130,0,0.08)',
                border: `1.5px solid ${
                  index % 3 === 0
                    ? 'rgba(0,173,230,0.15)'
                    : index % 3 === 1
                    ? 'rgba(255,195,0,0.15)'
                    : 'rgba(255,130,0,0.15)'
                }`,
                color: index % 3 === 0
                  ? 'rgba(0,173,230,0.4)'
                  : index % 3 === 1
                  ? 'rgba(200,150,0,0.4)'
                  : 'rgba(255,130,0,0.4)',
              }}
            >
              <span className="text-sm">{element.icon}</span>
              <span>{element.text}</span>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Decorative shapes in corners */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute -top-10 -left-10 w-32 h-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,173,230,0.2) 0%, rgba(0,173,230,0) 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,195,0,0.2) 0%, rgba(255,195,0,0) 70%)',
        }}
      />

      {/* Subtle confetti dots */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: [0, 0.15, 0.15],
            y: 0,
          }}
          transition={{
            duration: 2,
            delay: i * 0.05,
            ease: 'easeOut',
          }}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0
              ? 'rgba(0,173,230,0.25)'
              : i % 3 === 1
              ? 'rgba(255,195,0,0.25)'
              : 'rgba(255,100,100,0.2)',
          }}
        />
      ))}
    </div>
  );
}
