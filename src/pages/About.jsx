import React from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, Heart } from 'lucide-react'; // Using allowed icons for values

const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
        >
          <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Kisah Kami</h2>
          <div className="prose max-w-none text-lg text-secondary leading-relaxed">
            <p className="mb-4">
              Toko Jenazah didirikan dengan satu tujuan mulia: untuk memberikan layanan duka cita yang penuh hormat, empati, dan profesionalisme. Kami memahami bahwa kehilangan adalah salah satu pengalaman paling sulit dalam hidup, dan di saat-saat seperti itu, keluarga membutuhkan dukungan yang tulus dan terpercaya.
            </p>
            <p className="mb-4">
              Berawal dari kepedulian mendalam terhadap prosesi duka yang bermartabat, kami telah melayani masyarakat selama bertahun-tahun, membangun reputasi sebagai penyedia layanan yang dapat diandalkan. Setiap anggota tim kami dilatih untuk menangani setiap detail dengan kepekaan dan perhatian, memastikan bahwa setiap prosesi berjalan lancar dan sesuai dengan keinginan keluarga.
            </p>
            <p>
              Kami percaya bahwa setiap jiwa berhak mendapatkan penghormatan terakhir yang layak, dan kami berkomitmen untuk membantu keluarga melewati masa berduka dengan tenang, knowing that their loved ones are in caring hands.
            </p>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="bg-white p-8 rounded-lg shadow-md"
          >
            <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Misi Kami</h2>
            <p className="text-lg text-secondary leading-relaxed">
              Menyediakan layanan duka cita yang komprehensif, profesional, dan penuh empati, memastikan setiap prosesi berjalan dengan hormat dan sesuai dengan nilai-nilai keluarga. Kami berkomitmen untuk menjadi pendamping terpercaya di setiap langkah perjalanan duka.
            </p>
          </motion.section>
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="bg-white p-8 rounded-lg shadow-md"
          >
            <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Visi Kami</h2>
            <p className="text-lg text-secondary leading-relaxed">
              Menjadi penyedia layanan duka cita terkemuka yang diakui atas standar etika tertinggi, inovasi layanan, dan dedikasi tak tergoyahkan untuk mendukung keluarga di seluruh Indonesia.
            </p>
          </motion.section>
        </div>

        {/* Values */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
        >
          <h2 className="text-3xl font-semibold text-primary mb-8 text-center">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="text-center">
              <Heart size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Empati</h3>
              <p className="text-secondary">Kami mendengarkan dengan hati dan melayani dengan pemahaman mendalam terhadap perasaan Anda.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <Globe size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Integritas</h3>
              <p className="text-secondary">Kami menjunjung tinggi kejujuran, transparansi, dan etika dalam setiap tindakan.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <Users size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Profesionalisme</h3>
              <p className="text-secondary">Setiap layanan kami dilakukan dengan standar tertinggi dan keahlian yang teruji.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Team (Placeholder) */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="bg-white p-8 rounded-lg shadow-md"
        >
          <h2 className="text-3xl font-semibold text-primary mb-8 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="text-center">
              <div className="w-32 h-32 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-text-light text-5xl font-bold">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-primary">Tim Profesional</h3>
              <p className="text-secondary">Berdedikasi untuk melayani Anda.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <div className="w-32 h-32 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-text-light text-5xl font-bold">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-primary">Ahli Berpengalaman</h3>
              <p className="text-secondary">Dengan pengalaman bertahun-tahun.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <div className="w-32 h-32 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-text-light text-5xl font-bold">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-primary">Pendamping Setia</h3>
              <p className="text-secondary">Siap mendampingi setiap saat.</p>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;