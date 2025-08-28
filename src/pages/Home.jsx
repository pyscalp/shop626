import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import AnimatedHeadline from '../components/AnimatedHeadline';
import LazyImage from '../components/LazyImage';
import { SERVICES_DATA, TESTIMONIALS, GALLERY_IMAGES } from '../utils/constants';
import { Home as HomeIcon, Users, Package, Zap } from 'lucide-react'; // Import necessary icons

// Map string icon names to Lucide components for services
const ServiceIconMap = {
  Home: HomeIcon,
  Users: Users,
  Package: Package,
  Zap: Zap,
};

const Home = () => {
  return (
    <div className="bg-background text-text">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90 z-0"></div>
        <div className="absolute inset-0 bg-[url('/images/hero-bg-placeholder.webp')] bg-cover bg-center opacity-20 z-0"></div> {/* Placeholder for a subtle background image */}
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <AnimatedHeadline
            text="Mendampingi dengan Hormat, Melayani dengan Hati."
            className="mb-6"
            delay={0.5}
            stagger={0.03}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-lg md:text-xl text-text-light mb-8"
          >
            Kami hadir untuk memberikan dukungan penuh dan layanan profesional di saat-saat tersulit.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.5, type: 'spring', stiffness: 100 }}
          >
            <Link to="/contact">
              <Button size="lg" variant="primary">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="container mx-auto py-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-12"
        >
          Layanan Kami
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.slice(0, 4).map((service, index) => {
            const Icon = ServiceIconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center h-full flex flex-col justify-between items-center">
                  {Icon && <Icon size={48} className="text-accent mb-4" />}
                  <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                  <p className="text-secondary text-sm mb-4 flex-grow">{service.description}</p>
                  <Link to="/services">
                    <Button variant="outline" size="sm">
                      Lihat Detail
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="primary" size="lg">
              Lihat Semua Layanan
            </Button>
          </Link>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="container mx-auto py-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-12"
        >
          Momen Kenangan
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GALLERY_IMAGES.slice(0, 6).map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="aspect-square"
            >
              <LazyImage src={image.src} alt={image.alt} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button variant="primary" size="lg">
              Lihat Galeri Lengkap
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-secondary text-text-light py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-text-light text-center mb-12"
          >
            Apa Kata Mereka
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white text-text p-6 h-full flex flex-col justify-between">
                  <p className="italic mb-4 text-lg">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-primary">{testimonial.author}</p>
                    <p className="text-sm text-secondary">{testimonial.title}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-primary py-16 px-4 text-center text-text-light">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Siap Mendampingi Anda
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
        >
          Jangan ragu untuk menghubungi kami. Tim kami siap membantu Anda 24/7.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.4, type: 'spring', stiffness: 100 }}
        >
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;