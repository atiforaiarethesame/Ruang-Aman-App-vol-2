export const APP_URL = 'https://ruang-aman-app.vercel.app/';

export const CONTACT_INFO = {
  email: 'ruangamanteams@gmail.com',
  phoneDisplay: '+62 81401751985',
  phoneHref: 'tel:+6281401751985',
} as const;

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export interface UsageStep {
  step: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  audience: string;
  title: string;
  points: string[];
}

export const NAV_LINKS = [
  { label: 'Masalah', href: '#masalah' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Tampilan', href: '#tampilan' },
  { label: 'Cara Pakai', href: '#cara-pakai' },
  { label: 'Kontak', href: '#kontak' },
] as const;

export const SUPPORTED_CATEGORIES = [
  'Bullying verbal',
  'Bullying fisik',
  'Bullying sosial',
  'Cyberbullying',
  'Bullying lainnya',
] as const;

export const TIMELINE_STAGES = [
  'Laporan diterima',
  'Sedang ditinjau admin',
  'Petugas telah ditugaskan',
  'Proses penanganan berlangsung',
  'Evaluasi dan tindak lanjut',
  'Laporan selesai',
] as const;

export const PROBLEMS: ProblemItem[] = [
  {
    number: '01',
    title: 'Takut Identitas Terbongkar',
    description:
      'Banyak siswa SMP dan SMA memilih diam karena khawatir nama atau identitas mereka diketahui pelaku maupun lingkungan sekitar.',
  },
  {
    number: '02',
    title: 'Ragu Melapor ke Internal Sekolah',
    description:
      'Siswa sering merasa canggung atau khawatir adanya konflik kepentingan saat harus menyampaikan kejadian secara langsung di sekolah.',
  },
  {
    number: '03',
    title: 'Alur Penanganan Tidak Jelas',
    description:
      'Tanpa saluran yang terstruktur, pelapor tidak tahu apakah laporannya sudah dibaca, siapa yang menangani, dan sampai mana prosesnya.',
  },
  {
    number: '04',
    title: 'Kurangnya Ruang Komunikasi Terarah',
    description:
      'Siswa membutuhkan tempat aman untuk berdiskusi mengenai langkah perlindungan lanjutan bersama pendamping yang tepat.',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'formulir',
    title: 'Formulir Pelaporan Terarah',
    description:
      'Laporkan kejadian berdasarkan kategori perundungan, tanggal, lokasi, kronologi, serta pilih mode Identitas Samaran atau Tampilkan ke Petugas.',
    highlight: '5 kategori perundungan & tinjauan ringkasan sebelum kirim',
  },
  {
    id: 'petugas',
    title: 'Pilih Petugas Pendamping',
    description:
      'Kenali profil, keahlian, dan ketersediaan staf profesional lembaga independen RUANG AMAN, lalu tentukan preferensi pendamping yang paling nyaman.',
    highlight: 'Konseling psikososial, perundungan digital, hingga mediasi',
  },
  {
    id: 'pantau',
    title: 'Pantau Tahapan Laporan',
    description:
      'Setiap laporan tercatat dengan nomor ID unik seperti RA-2026-001 dan linimasa progres 6 tahap yang dapat dipantau secara transparan.',
    highlight: 'Dari laporan diterima hingga evaluasi dan selesai',
  },
  {
    id: 'komunikasi',
    title: 'Komunikasi Aman',
    description:
      'Ruang pesan terarah antara pelapor dan petugas pendamping yang telah ditugaskan oleh admin RUANG AMAN untuk membahas langkah perlindungan.',
    highlight: 'Percakapan terfokus pada satu kasus yang sedang berjalan',
  },
  {
    id: 'riwayat',
    title: 'Riwayat & Pencarian Laporan',
    description:
      'Cari laporan berdasarkan nomor ID, kategori, atau lokasi kejadian, saring sesuai status penanganan, dan buka detail laporan kapan saja.',
    highlight: 'Akses cepat ke ringkasan kronologi dan petugas ditugaskan',
  },
  {
    id: 'simulasi',
    title: 'Mode Simulasi Pelapor & Admin',
    description:
      'Aplikasi menyediakan mode simulasi peran Pelapor dan Admin Lembaga RUANG AMAN agar alur pelaporan hingga penugasan petugas dapat dicoba langsung.',
    highlight: 'Membantu siswa dan pendidik memahami alur sistem secara menyeluruh',
  },
];

export const USAGE_STEPS: UsageStep[] = [
  {
    step: '01',
    title: 'Buka Aplikasi & Buat Laporan',
    description:
      'Pilih kategori perundungan, tuliskan lokasi serta kronologi kejadian, lalu tentukan apakah ingin memakai identitas samaran atau terbuka ke petugas.',
  },
  {
    step: '02',
    title: 'Tentukan Preferensi Petugas',
    description:
      'Tinjau profil konselor atau koordinator perlindungan dari lembaga independen RUANG AMAN dan pilih pendamping yang membuatmu paling nyaman.',
  },
  {
    step: '03',
    title: 'Pantau Progres Penanganan',
    description:
      'Ikuti perkembangan laporan melalui 6 tahapan status yang diperbarui secara berurutan setelah admin meninjau dan menugaskan petugas.',
  },
  {
    step: '04',
    title: 'Terhubung di Komunikasi Aman',
    description:
      'Gunakan ruang pesan bersama petugas yang telah ditugaskan untuk berdiskusi secara tenang dan menyepakati langkah perlindungan lanjutan.',
  },
];

export const USER_BENEFITS: BenefitItem[] = [
  {
    audience: 'Bagi Siswa SMP & SMA',
    title: 'Berani Bersuara Tanpa Rasa Takut',
    points: [
      'Menyampaikan kejadian dengan opsi identitas samaran dan alur formulir yang jelas.',
      'Didampingi petugas lembaga independen di luar struktur sekolah sehingga terasa lebih objektif.',
      'Mengetahui kejelasan status penanganan tanpa harus menebak-nebak kelanjutannya.',
    ],
  },
  {
    audience: 'Bagi Orang Tua, Guru & Warga Sekolah',
    title: 'Penanganan Terstruktur dan Akuntabel',
    points: [
      'Membantu mengenali berbagai bentuk perundungan mulai dari verbal, fisik, sosial, hingga cyberbullying.',
      'Menyediakan kanal koordinasi perlindungan apabila kesepakatan dengan pihak wali atau sekolah dibutuhkan.',
      'Memperkenalkan budaya saling menjaga agar lingkungan belajar tetap aman dan nyaman.',
    ],
  },
];
