export interface PhilosophyItem {
  id: 'brain' | 'circuit' | 'letters' | 'keyhole' | 'complete';
  number: string;
  badge: string;
  title: string;
  part: string;
  tabLabel: string;
  subtitle: string;
  description: string;
  accentColor: string;
  scrollRange: [number, number]; // [startProgress, endProgress]
}

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    id: 'brain',
    number: '01',
    badge: 'Kecerdasan Insani',
    part: 'Otak Kiri',
    tabLabel: 'Otak Kiri',
    title: 'Kecerdasan Manusia',
    subtitle: 'Simbol Logika & Kreativitas Manusia',
    description:
      'Otak kiri melambangkan kemampuan manusia dalam berpikir, menganalisis, memecahkan masalah, dan menciptakan ide. Bagian ini menegaskan bahwa perkembangan kecerdasan buatan berawal dari kecerdasan dan kreativitas manusia.',
    accentColor: '#72A0C1',
    scrollRange: [0.0, 0.22],
  },
  {
    id: 'circuit',
    number: '02',
    badge: 'Fondasi Digital',
    part: 'Rangkaian Elektronik',
    tabLabel: 'Rangkaian',
    title: 'Teknologi & Komputasi',
    subtitle: 'Fondasi Komputasi & Sistem Digital',
    description:
      'Rangkaian elektronik menggambarkan teknologi, komputasi, pemrograman, dan sistem digital yang menjadi fondasi dalam pengembangan kecerdasan buatan.',
    accentColor: '#38BDF8',
    scrollRange: [0.22, 0.45],
  },
  {
    id: 'letters',
    number: '03',
    badge: 'Inti Sinergi',
    part: 'Huruf A + I',
    tabLabel: 'Huruf A + I',
    title: 'Manusia × Teknologi',
    subtitle: 'Sinergi yang Saling Melengkapi',
    description:
      'Huruf A dan I terbentuk dari elemen yang saling melengkapi seperti potongan puzzle. Keduanya menggambarkan hubungan antara manusia dan teknologi yang bukan untuk saling menggantikan, tetapi untuk bekerja bersama.',
    accentColor: '#818CF8',
    scrollRange: [0.45, 0.68],
  },
  {
    id: 'keyhole',
    number: '04',
    badge: 'Kunci Peluang',
    part: 'Keyhole',
    tabLabel: 'Keyhole',
    title: 'Kunci Inovasi Masa Depan',
    subtitle: 'Kunci Pembuka Peluang & Solusi',
    description:
      'Lubang kunci melambangkan hubungan yang terkunci dan terintegrasi antara kecerdasan manusia dengan teknologi. AI menjadi salah satu kunci untuk membuka peluang dan inovasi baru di masa depan.',
    accentColor: '#67E8F9',
    scrollRange: [0.68, 0.88],
  },
  {
    id: 'complete',
    number: '05',
    badge: 'Harmonisasi Utuh',
    part: 'Logo Utuh Artesion',
    tabLabel: 'Logo Utuh',
    title: 'Satu Kesatuan Kecerdasan',
    subtitle: 'Harmonisasi Manusia & Teknologi',
    description:
      'Ketika seluruh elemen menyatu, terbentuk sebuah identitas yang merepresentasikan harmonisasi antara logika manusia dan kemampuan teknologi. Bukan manusia melawan mesin, tetapi manusia bersama teknologi.',
    accentColor: '#9BBFDB',
    scrollRange: [0.88, 1.0],
  },
];
