export const NAV_LINKS = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

export const SOCIAL_LINKS = [
  { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/tokojenazah' },
  { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/tokojenazah' },
  { name: 'WhatsApp', icon: 'MessageCircle', url: 'https://wa.me/6281234567890' }, // Using MessageCircle for WhatsApp
];

export const SERVICES_DATA = [
  {
    title: 'Layanan Pemakaman',
    description: 'Kami menyediakan layanan pemakaman lengkap, dari persiapan hingga prosesi, dengan penuh hormat dan perhatian.',
    icon: 'Home', // Using Home as a symbol for final resting place
    features: [
      'Pengurusan Dokumen',
      'Persiapan Jenazah',
      'Penyediaan Peti Mati',
      'Transportasi',
      'Upacara Pemakaman',
      'Pendampingan Keluarga',
    ],
    price: 'Mulai dari Rp 5.000.000',
  },
  {
    title: 'Layanan Kremasi',
    description: 'Proses kremasi yang profesional dan bermartabat, sesuai dengan keinginan keluarga dan tradisi.',
    icon: 'Zap', // Using Zap for transformation/energy
    features: [
      'Pengurusan Dokumen',
      'Transportasi',
      'Proses Kremasi',
      'Penyediaan Guci Abu',
      'Layanan Penyimpanan Abu',
      'Konsultasi',
    ],
    price: 'Mulai dari Rp 7.000.000',
  },
  {
    title: 'Perlengkapan Duka',
    description: 'Menyediakan berbagai perlengkapan duka berkualitas tinggi untuk memenuhi kebutuhan Anda.',
    icon: 'Package', // Using Package for goods/items
    features: [
      'Peti Mati Berbagai Jenis',
      'Guci Abu',
      'Bunga Duka Cita',
      'Pakaian Duka',
      'Perlengkapan Upacara',
      'Cinderamata Duka',
    ],
    price: 'Tergantung Pilihan',
  },
  {
    title: 'Konsultasi & Pendampingan',
    description: 'Kami siap memberikan konsultasi dan pendampingan emosional bagi keluarga yang berduka.',
    icon: 'Users', // Using Users for community/support
    features: [
      'Konsultasi Pra-Kematian',
      'Pendampingan Psikologis',
      'Dukungan Hukum (Dasar)',
      'Perencanaan Warisan (Dasar)',
      'Manajemen Duka',
      'Layanan Purna-Duka',
    ],
    price: 'Gratis (Sesi Awal)',
  },
];

export const GALLERY_IMAGES = [
  { src: '/images/gallery-1.svg', alt: 'Simbol Kenangan' },
  { src: '/images/gallery-2.svg', alt: 'Simbol Kedamaian' },
  { src: '/images/gallery-3.svg', alt: 'Simbol Martabat' },
  { src: '/images/gallery-4.svg', alt: 'Simbol Dukungan' },
  { src: '/images/gallery-5.svg', alt: 'Simbol Kenyamanan' },
  { src: '/images/gallery-6.svg', alt: 'Simbol Warisan' },
];

export const TESTIMONIALS = [
  {
    quote: "Pelayanan Toko Jenazah sangat profesional dan penuh empati. Mereka membantu kami melewati masa sulit ini dengan lancar.",
    author: "Bapak Budi Santoso",
    title: "Keluarga Almarhumah",
  },
  {
    quote: "Kami sangat terbantu dengan panduan yang jelas dan dukungan yang diberikan. Terima kasih atas dedikasi tim Toko Jenazah.",
    author: "Ibu Siti Aminah",
    title: "Keluarga Almarhum",
  },
  {
    quote: "Dari awal hingga akhir, semuanya diurus dengan sangat baik. Kami merasa didampingi dan dihormati.",
    author: "Keluarga Wijaya",
    title: "Keluarga Almarhum",
  },
];