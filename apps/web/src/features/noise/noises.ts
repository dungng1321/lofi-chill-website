export interface INoise {
  id: string;
  name: string;
  src: string;
}

// City rain is not listed here: it also drives the rainy background,
// so its volume lives in rainSlice.
export const RAIN_ID = 'city_rain';
export const RAIN_SRC = '/assets/musics/rain_city.mp3';

export const noises: INoise[] = [
  {
    id: 'city_traffic',
    name: 'City traffic',
    src: '/assets/musics/city_traffic.mp3',
  },
  { id: 'campfire', name: 'Campfire', src: '/assets/musics/campfire.mp3' },
  { id: 'fireplace', name: 'Fireplace', src: '/assets/musics/fireplace.mp3' },
  { id: 'snow', name: 'Snow', src: '/assets/musics/snow.mp3' },
  {
    id: 'summer_storm',
    name: 'Summer Storm',
    src: '/assets/musics/summer_storm.mp3',
  },
  { id: 'fan', name: 'Fan', src: '/assets/musics/fan.mp3' },
  {
    id: 'forest_night',
    name: 'Forest Night',
    src: '/assets/musics/forest_night.mp3',
  },
  { id: 'waves', name: 'Wave', src: '/assets/musics/waves.mp3' },
  { id: 'ocean', name: 'Ocean', src: '/assets/musics/ocean.mp3' },
  { id: 'wind', name: 'Wind', src: '/assets/musics/wind.mp3' },
  { id: 'birds', name: 'Birds', src: '/assets/musics/birds.mp3' },
  {
    id: 'people',
    name: 'People',
    src: '/assets/musics/people_talk_inside.mp3',
  },
  { id: 'river', name: 'River', src: '/assets/musics/river.mp3' },
  {
    id: 'rain_forest',
    name: 'Rain Forest',
    src: '/assets/musics/rain_forest.mp3',
  },
];

export interface IMix {
  name: string;
  // Volume (0-100) by noise id, including RAIN_ID; missing noises are off
  volumes: Record<string, number>;
}

export const defaultMixes: IMix[] = [
  { name: 'Rainy night', volumes: { [RAIN_ID]: 50, fireplace: 40 } },
  { name: 'Campfire', volumes: { campfire: 60, forest_night: 30 } },
  { name: 'Beach', volumes: { waves: 60, wind: 20 } },
  { name: 'Forest', volumes: { forest_night: 50, river: 40 } },
  { name: 'Café', volumes: { people: 50, city_traffic: 15 } },
];
