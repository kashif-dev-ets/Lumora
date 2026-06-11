export const MOODS = [
  { id: 'happy', emoji: '😀', label: 'Happy', color: '#FBBF24' },
  { id: 'calm', emoji: '😊', label: 'Calm', color: '#34D399' },
  { id: 'neutral', emoji: '😐', label: 'Neutral', color: '#94A3B8' },
  { id: 'sad', emoji: '😔', label: 'Sad', color: '#60A5FA' },
  { id: 'angry', emoji: '😡', label: 'Angry', color: '#F87171' },
];

export const getMoodById = (id) => MOODS.find((m) => m.id === id) || MOODS[2];
