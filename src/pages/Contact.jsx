import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import { MapPin, Mail, Phone, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';

// Map string icon names to Lucide components for social links
const IconMap = {
  Facebook: Facebook,
  Instagram: Instagram,
  MessageCircle: MessageCircle,
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form after submission
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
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
          Hubungi Kami
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-lg md:text-xl text-secondary text-center mb-16 max-w-3xl mx-auto"
        >
          Kami siap mendengarkan dan membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir di bawah ini atau informasi kontak lainnya.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="bg-white p-8 rounded-lg shadow-md"
          >
            <h2 className="text-2xl font-semibold text-primary mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                id="name"
                label="Nama Lengkap"
                type="text"
                placeholder="Nama Anda"
                register={register}
                error={errors.name?.message}
                {...register("name", { required: "Nama lengkap wajib diisi." })}
              />
              <Input
                id="email"
                label="Email"
                type="email"
                placeholder="email@contoh.com"
                register={register}
                error={errors.email?.message}
                {...register("email", {
                  required: "Email wajib diisi.",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Alamat email tidak valid."
                  }
                })}
              />
              <Input
                id="phone"
                label="Nomor Telepon (Opsional)"
                type="tel"
                placeholder="Contoh: 081234567890"
                register={register}
                error={errors.phone?.message}
                {...register("phone", {
                  pattern: {
                    value: /^[0-9\s\-\+()]*$/,
                    message: "Nomor telepon tidak valid."
                  }
                })}
              />
              <Textarea
                id="message"
                label="Pesan Anda"
                placeholder="Tulis pesan Anda di sini..."
                register={register}
                error={errors.message?.message}
                {...register("message", { required: "Pesan wajib diisi." })}
              />
              <Button type="submit" variant="primary" size="lg" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-semibold text-primary mb-6">Informasi Kontak</h2>
              <ul className="space-y-4 text-lg text-text">
                <li className="flex items-start">
                  <MapPin size={24} className="text-accent mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold">Alamat:</span><br />
                    Jl. Kehidupan No. 123, Kel. Damai, Kec. Sentosa, Kota Bahagia, 12345, Indonesia
                  </div>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-accent mr-3" />
                  <div>
                    <span className="font-semibold">Telepon:</span><br />
                    <a href="tel:+622112345678" className="hover:text-accent transition-colors">(021) 1234 5678</a>
                  </div>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-accent mr-3" />
                  <div>
                    <span className="font-semibold">Email:</span><br />
                    <a href="mailto:info@tokojenazah.com" className="hover:text-accent transition-colors">info@tokojenazah.com</a>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-semibold text-primary mb-6">Ikuti Kami</h2>
              <div className="flex space-x-6 justify-center lg:justify-start">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = IconMap[social.icon];
                  return (
                    IconComponent && (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Kunjungi kami di ${social.name}`}
                        className="text-primary hover:text-accent transition-colors duration-200"
                      >
                        <IconComponent size={40} />
                      </a>
                    )
                  );
                })}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
              className="bg-white p-4 rounded-lg shadow-md aspect-video"
            >
              <h2 className="text-2xl font-semibold text-primary mb-4">Lokasi Kami</h2>
              <div className="w-full h-64 bg-gray-200 rounded-md flex items-center justify-center text-secondary">
                <p>Peta Lokasi (Placeholder)</p>
                {/* Replace with actual map embed (e.g., Google Maps iframe) */}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;