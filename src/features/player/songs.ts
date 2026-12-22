export interface ISong {
  name: string;
  src: string;
}

export type Mood = 'chill' | 'jazzy' | 'sleep';

export const playlists: Record<Mood, ISong[]> = {
  chill: [
    { name: 'Secrets', src: './assets/lofi/chill1.mp3' },
    { name: 'Hot', src: './assets/lofi/chill2.mp3' },
    { name: 'Pepper', src: './assets/lofi/chill3.mp3' },
    { name: 'Chilly', src: './assets/lofi/chill4.mp3' },
  ],
  jazzy: [
    { name: 'The autumn leaves', src: './assets/lofi/jazz1.mp3' },
    { name: 'King Joe', src: './assets/lofi/jazz2.mp3' },
    { name: 'Saxophone', src: './assets/lofi/jazz3.mp3' },
  ],
  sleep: [
    { name: 'Sleep Sleep Sleep', src: './assets/lofi/sleepy1.mp3' },
    { name: 'Good Night', src: './assets/lofi/sleepy2.mp3' },
    { name: 'Count the sheep', src: './assets/lofi/sleepy3.mp3' },
    { name: 'Dreamee', src: './assets/lofi/sleepy4.mp3' },
  ],
};
