import { asset } from "../utils/asset.js";

const TITLE = "Натяжные стены";

/** Cover first (living room: grey sofa, painting on olive wall, floor glow), then rooms; previous photo last. */
const ORDER = [
  "001", "002", "003", "004", "005", "006", "007",
  "008", "009", "010", "011", "012", "013", "014",
];

export const WALLS_GALLERY = ORDER.map((id, index) => ({
  id: `walls-${id}`,
  full: asset(`/images/walls/walls-${id}.jpeg`),
  thumb: asset(`/images/walls/thumbs/walls-${id}.jpeg`),
  alt: `${TITLE} — пример работы ${index + 1}`,
}));

export const WALLS_COVER = {
  src: asset("/images/walls/cover/walls-001.jpeg"),
  width: 960,
  height: 720,
};
