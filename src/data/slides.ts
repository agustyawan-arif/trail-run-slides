export type SlideContent = {
  id: string;
  title?: string;
  subtitle?: string;
  content?: React.ReactNode;
  speakerNotes?: string;
  type?: 'cover' | 'standard' | 'comparison' | 'chart' | 'quote' | 'image';
};

export const slides: SlideContent[] = [
  {
    id: '1-cover',
    type: 'cover',
    title: 'Naik Gunung Kok Lari?',
    subtitle: 'Mengenal Trail Running dari Sudut Pandang Pemula',
    speakerNotes: 'Saya nggak datang ke sini buat ngajak teman-teman ikut trail run. Saya cuma mau ngajak kenalan sama olahraga yang dulu menurut saya juga… agak aneh.'
  },
  {
    id: '2-what-comes-to-mind',
    type: 'standard',
    title: 'Apa yang Terlintas di Kepala Kalian?',
    speakerNotes: 'Kalau jawabannya semua… ya memang semuanya bisa jadi bagian dari trail running.\n\n[Pause]\n\nYang terakhir sih nggak wajib.'
  },
  {
    id: '3-what-is-it',
    type: 'comparison',
    title: 'Jadi… Apa Itu Trail Running?',
    speakerNotes: 'Kalau road run lawannya jarak, trail run lawannya juga gravitasi.'
  },
  {
    id: '4-10k-not-same',
    type: 'comparison',
    title: '10 Kilometer Belum Tentu Sama',
    speakerNotes: 'Di trail running, kilometer cuma menceritakan setengah cerita.'
  },
  {
    id: '5-what-makes-it-hard',
    type: 'standard',
    title: 'Yang Bikin Berat Apa?',
    speakerNotes: 'Kalau di jalan kita tinggal maju. Di gunung… banyak variabel lain yang ikut bermain.'
  },
  {
    id: '6-elevation-citicon',
    type: 'chart',
    title: 'Kenapa Trail Runner Selalu Bahas Elevasi?',
    subtitle: 'Pakainya patokan yang kita kenal: Gedung Citicon',
    speakerNotes: 'Jadi selama Merbabu, saya naik secara akumulatif setara naik ke rooftop Citicon hampir 17 kali.'
  },
  {
    id: '7-route-shape',
    type: 'chart',
    title: 'Jarak Boleh Mirip, Bentuk Jalurnya Belum Tentu',
    subtitle: 'Semua rute dimulai dari elevasi relatif 0 m agar profil tanjakan–turunan mudah dibandingkan.',
    speakerNotes: 'Semanggi hampir datar. Cisadon mulai kelihatan tanjakan-turunannya. Jayagiri lebih panjang dan kompleks. Merbabu punya tanjakan panjang dan elevasi paling ekstrem.\n\n[Closing]\n\nDan ini baru elevasinya… kita belum ngomongin batunya.'
  },
  {
    id: '8-pace-is-a-lie',
    type: 'comparison',
    title: 'Pace Itu Bohong 😆',
    speakerNotes: 'Mana yang lebih capek?\n\n[Closing]\n\nMakanya trail runner jarang pamer pace.'
  },
  {
    id: '9-power-hiking',
    type: 'image',
    title: 'Trail Running Bukan Selalu Tentang Lari',
    speakerNotes: 'Di tanjakan curam, berjalan cepat sering lebih efisien daripada memaksa berlari.'
  },
  {
    id: '10-basic-prep',
    type: 'standard',
    title: 'Persiapan Dasar',
  },
  {
    id: '11-gear',
    type: 'image',
    title: 'Perlengkapan',
    speakerNotes: '[Presenter cue: Bawa barang asli saat presentasi.]'
  },
  {
    id: '12-navigation',
    type: 'standard',
    title: 'Navigasi',
    speakerNotes: 'Kalau lama nggak lihat marking, kemungkinan besar… salah jalan.'
  },
  {
    id: '13-fueling',
    type: 'standard',
    title: 'Fueling',
    speakerNotes: 'Trail runner makan setiap 30–45 menit.'
  },
  {
    id: '14-levels',
    type: 'standard',
    title: 'Trail Run Punya Level?',
    speakerNotes: 'Nggak semua trail run itu ultra.'
  },
  {
    id: '15-before-register',
    type: 'standard',
    title: 'Sebelum Daftar Race…',
  },
  {
    id: '16-itra',
    type: 'image',
    title: 'Kenalan dengan ITRA',
    speakerNotes: 'Jadi sebelum daftar race, kita nggak cuma lihat posternya keren atau view-nya bagus. Kita juga bisa baca karakter race tersebut.'
  },
  {
    id: '17-my-first-race',
    type: 'standard',
    title: 'Jadi… Saya Memilih Merbabu',
  },
  {
    id: '18-race-day',
    type: 'standard',
    title: 'Race Day',
  },
  {
    id: '19-memories',
    type: 'image',
    title: 'Momen yang Paling Saya Ingat',
  },
  {
    id: '20-hardest-point',
    type: 'quote',
    title: 'Titik Terberat',
    speakerNotes: 'Ada momen fisik udah habis...\n\n[Pause]\n\n…yang tersisa cuma niat buat nyelesaiin.\n\n(Story points: capek luar biasa, mental diuji, dorongan hati untuk tetap melangkah sampai finis)'
  },
  {
    id: '21-full-circle',
    type: 'cover',
    title: 'Naik Gunung Kok Lari?',
    speakerNotes: 'Kalau suatu hari nanti teman-teman melihat orang sedang lari di gunung… mungkin sekarang sudah sedikit lebih paham kenapa mereka memilih melakukannya.'
  },
  {
    id: '22-myth-vs-fact',
    type: 'comparison',
    title: 'Myth vs Fact',
  }
];
