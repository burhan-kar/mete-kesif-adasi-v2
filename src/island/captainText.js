export const captainTitle = { tr: 'Kaptan Köpük', en: 'Captain Bubble' };

export const captainTips = [
  { tr: 'Ekrana dokun, sana el sallayayım!', en: 'Tap the screen and I’ll wave!' },
  { tr: 'Deniz fenerini görüyor musun?', en: 'Can you spot the lighthouse?' },
  { tr: 'Gökte kaç martı var?', en: 'How many gulls are in the sky?' },
  { tr: 'Yelken ne renk?', en: 'What color is the sail?' },
];

export const bayRounds = [
  {
    question: { tr: 'Koyda kaç martı var?', en: 'How many gulls are in the bay?' },
    options: [
      { tr: 'Bir', en: 'One', icon: '1' },
      { tr: 'İki', en: 'Two', icon: '2' },
      { tr: 'Üç', en: 'Three', icon: '3' },
    ],
    answer: 2,
    explanation: { tr: 'Bir, iki, üç! Koyda üç martı var.', en: 'One, two, three! There are three gulls in the bay.' },
  },
  {
    question: { tr: 'Rüzgâr teknede neyi şişirir?', en: 'What does the wind fill on a boat?' },
    options: [
      { tr: 'Yelkeni', en: 'The sail', icon: 'sail' },
      { tr: 'Çapayı', en: 'The anchor', icon: 'anchor' },
      { tr: 'Can simidini', en: 'The life ring', icon: 'ring' },
    ],
    answer: 0,
    explanation: { tr: 'Rüzgâr yelkeni şişirir, tekne ilerler.', en: 'The wind fills the sail and moves the boat.' },
  },
  {
    question: { tr: 'Gece teknelere hangi yapı yol gösterir?', en: 'Which building guides boats at night?' },
    options: [
      { tr: 'Saray', en: 'Palace', icon: 'castle' },
      { tr: 'Deniz feneri', en: 'Lighthouse', icon: 'beacon' },
      { tr: 'Saat kulesi', en: 'Clock tower', icon: 'clock' },
    ],
    answer: 1,
    explanation: { tr: 'Deniz fenerinin ışığı kıyıyı gösterir.', en: 'The lighthouse shines a light to show boats the shore.' },
  },
];
