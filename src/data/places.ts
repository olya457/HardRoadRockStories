export type Place = {
  id: PlaceImageKey;
  title: string;
  coords: string;
  rating: number;
  description: string;
};

export type PlaceImageKey =
  | 'dunes' | 'lighthouse' | 'valparaiso' | 'riverlights' | 'progress'
  | 'washington' | 'barker' | 'whihala' | 'studebaker' | 'crown';

import { placeImages } from '../assets/placeImages';
export { placeImages }; 

export const PLACES: Place[] = [
  {
    id: 'dunes',
    title: 'Indiana Dunes National Park',
    coords: '41.6533, -87.0523',
    rating: 4.9,
    description:
      'Northern Indiana is unimaginable without dunes - a place where nature sounds in its own rhythm. Soft sand, salty wind and the constant roar of waves create the feeling of an endless stage. The shore of Lake Michigan looks like it was born for guitar ballads. By day - light, calm and spacious, and at night - romantic glow of bonfires and lively chords from travelers playing under the stars. This is not just a beach - it is part of the soul of Northern Indiana, where nature and music become one.',
  },
  {
    id: 'lighthouse',
    title: 'Michigan City Lighthouse',
    coords: '41.7312, -86.9056',
    rating: 4.8,
    description:
      'This old lighthouse is a symbol of the coast and one of the most photogenic objects in Northern Indiana. As the sun sets, the sky explodes with shades of red, and the waves reflect orange light. The sounds of the surf here are combined with the wind singing its own rock track. The atmosphere of peace and strength at the same time creates the feeling that you are standing on the border between reality and a scene from your favorite music video. This is a place about harmony, memories and inspiration.',
  },
  {
    id: 'valparaiso',
    title: 'Valparaiso Downtown Square',
    coords: '41.4742, -87.0611',
    rating: 4.7,
    description:
      'The central square of Valparaiso is the heart of the city, where classical architecture meets musical culture. Blues duos and street musicians often play here, and in the evening the light from the lanterns spills over the cobblestones, creating a romantic scene. Coffee shops are filled with people discussing music and life. This is a place for those looking for energy, drive and comfort at the same time. Valparaiso Square is the melody of calm rock and roll.',
  },
  {
    id: 'riverlights',
    title: 'South Bend River Lights',
    coords: '41.6769, -86.2510',
    rating: 4.9,
    description:
      'This is one of the most famous night attractions in the entire region. When darkness falls, the St. Joseph River turns into a living symphony of lights - colored rays are reflected in the water, forming a moving neon pattern. Spectators stand on the shore, listening to the water "play" under the lights. The place looks like it was created for an album cover. Here you want to stop, take a deep breath and feel that art can not only be heard, but also seen.',
  },
  {
    id: 'progress',
    title: 'Century of Progress Homes',
    coords: '41.6925, -86.9821',
    rating: 4.7,
    description:
      'Five architectural masterpieces that have survived from the 1933 exhibition. Their futuristic design perfectly contrasts with the nature around them. Glass facades, smooth lines, soft colors - all this creates the impression that you have fallen into a retro-science fantasy. They symbolize the spirit of change and progress, but in combination with the surrounding dunes they look very poetic. The perfect place for photos that convey the atmosphere of old rock and modern beauty.',
  },
  {
    id: 'washington',
    title: 'Washington Park Beach',
    coords: '41.7205, -86.9003',
    rating: 4.8,
    description:
      'One of the most famous beaches in the region, combining nature, relaxation and music. In the summer, local bands often play here, creating the feeling of a festival right on the sand. The beach is surrounded by green dunes, and in the evenings the sky is painted in rich purple and orange shades. People come here to relax, listen to the waves, take photos or just sit by the water with headphones. A place where peace and music merge into one chord.',
  },
  {
    id: 'barker',
    title: 'Barker Mansion',
    coords: '41.7157, -86.9037',
    rating: 4.6,
    description:
      'Barker Mansion is a story frozen in time. The former home of industrialist John Barker has been transformed into a museum that amazes with its architecture. Huge staircases, old interiors, mirrors reflecting the light of lamps - everything resembles footage from a Gothic music video. The atmosphere here is both mysterious and majestic. This is a place for those who love history with a slight touch of drama and art.',
  },
  {
    id: 'whihala',
    title: 'Whihala Beach',
    coords: '41.6801, -87.4999',
    rating: 4.7,
    description:
      'A small beach with a beautiful view of Chicago across the lake. Here you always feel the balance between nature and the city. At night, the city lights twinkle in the distance, resembling a concert stage. People come here to find peace after a busy day. An ideal place for evening walks and photos with an atmosphere of peace and light rock.',
  },
  {
    id: 'studebaker',
    title: 'Studebaker National Museum',
    coords: '41.6715, -86.2552',
    rating: 4.8,
    description:
      'A place where technology turns into art. Cars standing under the lights look like sculptures. Chrome, glare, smooth lines - everything resembles the cover of a classic rock album. Here you can feel the spirit of the 50s-70s, when freedom and speed were synonymous with music. For lovers of retro aesthetics and shine, this place will be a real find.',
  },
  {
    id: 'crown',
    title: 'Crown Point Courthouse',
    coords: '41.4181, -87.3655',
    rating: 4.9,
    description:
      'This building is like something out of a movie. The ancient architecture, tall columns, arches and domes create a sense of grandeur. In the evening, it is illuminated with golden lights, resembling a theater stage. The square near the courthouse often hosts concerts and cultural events, making this place the center of city life. Ideal for those who love history, music and architecture.',
  },
];

export const PLACE_MAP: Record<PlaceImageKey, Place> =
  PLACES.reduce((acc, p) => ((acc[p.id] = p), acc), {} as Record<PlaceImageKey, Place>);
