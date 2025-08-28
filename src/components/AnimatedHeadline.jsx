import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.text - The text to animate.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 * @param {number} [props.delay=0] - Initial delay before animation starts.
 * @param {number} [props.stagger=0.05] - Stagger delay between each character.
 */
const AnimatedHeadline = ({ text, className = '', delay = 0, stagger = 0.05 }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={`text-4xl md:text-5xl lg:text-6xl font-bold text-text-light leading-tight ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split(" ").map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-2">
          {word.split("").map((char, charIndex) => (
            <motion.span key={charIndex} className="inline-block" variants={itemVariants}>
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
};

export default AnimatedHeadline;