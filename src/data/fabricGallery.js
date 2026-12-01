import { asset } from "../utils/asset.js";

const TITLE = "Тканевые потолки";

/** Cover first (closed black rectangle, warm perimeter light, window below), then remaining; previous photo last. */
const ORDER = ["001", "002", "003", "004", "005", "006", "007"];

export const FABRIC_GALLERY = ORDER.map((id, index) => ({
  id: `fabric-${id}`,
  full: asset(`/images/fabric/fabric-${id}.jpeg`),
  thumb: asset(`/images/fabric/thumbs/fabric-${id}.jpeg`),
  alt: `${TITLE} — пример работы ${index + 1}`,
}));

export const FABRIC_COVER = {
  src: asset("/images/fabric/cover/fabric-001.jpeg"),
  width: 960,
  height: 720,
};
