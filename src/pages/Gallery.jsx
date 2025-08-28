import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from '../components/LazyImage';
import { GALLERY_IMAGES } from '../utils/constants';

const Gallery = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="bg-background text-text py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-12"
        >
          Galeri Kenangan
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-lg md:text-xl text-secondary text-center mb-16 max-w-3xl mx-auto"
        >
          Kumpulan gambar yang merepresentasikan nilai-nilai dan suasana layanan kami. Setiap gambar adalah simbol dari penghormatan dan kedamaian.
        </motion.p>

        {/* Categories (Placeholder for future functionality) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['Semua', 'Pemakaman', 'Kremasi', 'Perlengkapan'].map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                index === 0 // 'Semua' is active by default
                  ? 'bg-accent text-text-light shadow-md'
                  : 'bg-white text-primary border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={imageVariants}
              transition={{ delay: index * 0.05 }}
              className="relative overflow-hidden rounded-lg shadow-lg group aspect-video" // Using aspect-video for a more common image ratio
            >
              <LazyImage src={image.src} alt={image.alt} className="group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-primary bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-text-light text-lg font-semibold text-center p-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
          {/* Add more placeholder images if needed to reach minimum 6, or repeat existing ones for demonstration */}
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={`extra-${index}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={imageVariants}
              transition={{ delay: (index + GALLERY_IMAGES.length) * 0.05 }}
              className="relative overflow-hidden rounded-lg shadow-lg group aspect-video"
            >
              <LazyImage src={image.src} alt={image.alt} className="group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-primary bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-text-light text-lg font-semibold text-center p-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox (Simplified for now, just a placeholder for the concept) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="mt-16 text-center text-secondary"
        >
          <p>Klik gambar untuk melihat lebih detail (fitur lightbox akan ditambahkan).</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;