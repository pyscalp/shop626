import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.src - The source URL of the image.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className=''] - Additional CSS classes.
 */
const LazyImage = ({ src, alt, className = '' }) => {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={`w-full h-full object-cover rounded-lg ${className}`}
      loading="lazy" // Native lazy loading
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
    />
  );
};

export default LazyImage;