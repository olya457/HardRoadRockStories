export const placeImages = {
  dunes: require('./dunes.png'),
  lighthouse: require('./lighthouse.png'),
  valparaiso: require('./valparaiso-square.png'),
  riverlights: require('./river-lights.png'),
  progress: require('./progress-homes.png'),
  washington: require('./washington-beach.png'),
  barker: require('./barker-mansion.png'),
  whihala: require('./whihala.png'),
  studebaker: require('./studebaker.png'),
  crown: require('./crown-courthouse.png'),
} as const;

export type PlaceImageKey = keyof typeof placeImages;
