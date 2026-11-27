/*
 * All imagery in one place. Photos are from Unsplash (free licence,
 * https://unsplash.com/license) and were picked to match each role:
 * artists for avatars, gear for beats, stages for open mics, scenes for
 * communities. Swap an ID here and every card using it updates.
 */
const base = "https://images.unsplash.com/";

export const avatar = (id: string, size = 200) =>
  `${base}${id}?w=${size}&h=${size}&fit=crop&crop=faces&auto=format&q=70`;

export const cover = (id: string, w = 800, h = 600) =>
  `${base}${id}?w=${w}&h=${h}&fit=crop&auto=format&q=70`;

export const IMG = {
  // people
  kidSolo: "photo-1764069414538-d6a3162d900e",      // young artist, white hoodie
  nasEcho: "photo-1625252073745-db09c487b078",      // cap, white tank, b&w
  queenMic: "photo-1644955727336-e50fcd5e533e",     // red cap, crop top
  dCypher: "photo-1597850043249-9fc05b07a682",      // b&w close portrait
  madChef: "photo-1610741338724-8b60c2983768",      // hoodie, glasses
  cyberBoy: "photo-1610716632424-4d45990bcd48",     // producer at the desk
  ariaVex: "photo-1615748561835-cff146a0b3a2",      // singer with guitar
  soulEngineer: "photo-1608319917470-9d9179430f8d", // singer on stage
  echoBreeze: "photo-1531463368359-151247409561",   // singer, hand raised
  lofiGhost: "photo-1763336332431-f9c526f6052c",    // headphones, laptop
  alif: "photo-1595422656857-ced3a4a0ce25",         // singer on stage
  me: "photo-1768247695735-e10baa73e917",           // signed-in user

  // gear and beats
  studio: "photo-1598488035139-bdbb2231ce04",
  sampler: "photo-1740850280028-00c36d916de0",
  vinyl: "photo-1603048588665-791ca8aea617",
  gearFlatlay: "photo-1477233534935-f5e6fe7c1159",
  pocketSampler: "photo-1756902935388-58990abb1f73",
  mixer: "photo-1518972559570-7cc1309f3229",
  amberVinyl: "photo-1616714109948-c74fe5029a4d",
  recordCloseup: "photo-1539375665275-f9de415ef9ac",
  micStand: "photo-1527261834078-9b37d35a4a32",

  // stages and scenes
  rapperSilhouette: "photo-1415886541506-6efc5e4b1786",
  crowd: "photo-1508973379184-7517410fb0bc",
  trumpet: "photo-1511192336575-5a79af67a629",
  bwPerformer: "photo-1763636218025-0c25ac4b4b1d",
  bwStage: "photo-1558258021-971dd2148be5",
  graffitiAlley: "photo-1530406831759-15c5c0cbce8b",
  jazzStage: "photo-1541804627596-3b5b9ef58c93",
  vintageMic: "photo-1511671782779-c97d3d27a1d4",
  saxophone: "photo-1415201364774-f6f0bb35f28f",
} as const;

export const ME_AVATAR = avatar(IMG.me);
