import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { SERVICES_DATA } from '../utils/constants';
import { Home as HomeIcon, Users, Package, Zap, Check } from 'lucide-react';

// Map string icon names to Lucide components for services
const ServiceIconMap = {
  Home: HomeIcon,
  Users: Users,
  Package: Package,
  Zap: Zap,
};

const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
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
          Layanan Kami
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-lg md:text-xl text-secondary text-center mb-16 max-w-3xl mx-auto"
        >
          Kami menyediakan berbagai layanan duka cita yang komprehensif, dirancang untuk meringankan beban Anda dan memastikan prosesi yang bermartabat.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, index) => {
            const Icon = ServiceIconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full flex flex-col justify-between">
                  <div>
                    {Icon && <Icon size={64} className="text-accent mb-6 mx-auto md:mx-0" />}
                    <h2 className="text-2xl font-semibold text-primary mb-4">{service.title}</h2>
                    <p className="text-secondary mb-6">{service.description}</p>

                    <h3 className="text-xl font-semibold text-primary mb-3">Fitur Utama:</h3>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-text">
                          <Check size={20} className="text-accent mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto pt-6 border-t border-gray-200">
                    <p className="text-xl font-bold text-accent mb-4">{service.price}</p>
                    <Button variant="primary" size="md" className="w-full">
                      Ajukan Pertanyaan
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="mt-16 bg-primary text-text-light p-8 rounded-lg shadow-md text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Butuh Bantuan Mendesak?</h2>
          <p className="text-lg mb-6">
            Kami siap melayani 24 jam sehari, 7 hari seminggu. Jangan ragu untuk menghubungi kami.
          </p>
          <Button variant="outline" size="lg" as={motion.a} href="tel:+622112345678">
            Telepon Sekarang: (021) 1234 5678
          </Button>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;