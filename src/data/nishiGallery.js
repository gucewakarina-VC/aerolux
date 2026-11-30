import { asset } from "../utils/asset.js";

const TITLE = "Скрытые карнизы и ниши";

/** Cover first (kitchen-living with grey sofa + brown curtains), then remaining by number. */
const NISHI_ORDER = [
  "001",
  "002",
  "003",
  "004",
  "005",
  "006",
  "007",
  "008",
  "009",
  "010",
  "011",
  "012",
  "013",
];

/** Unique additions from nishi-shtor (visual duplicates were archived). */
const SHTOR_ORDER = [
  "021",
  "022",
  "023",
  "024",
  "025",
  "026",
  "027",
  "028",
  "029",
  "030",
  "031",
  "032",
  "033",
  "034",
  "035",
  "036",
  "037",
  "038",
  "039",
  "040",
];

const NISHI_ITEMS = NISHI_ORDER.map((id) => ({
  id: `nishi-${id}`,
  full: asset(`/images/nishi/nishi-${id}.jpeg`),
  thumb: asset(`/images/nishi/thumbs/nishi-${id}.jpeg`),
}));

const SHTOR_ITEMS = SHTOR_ORDER.map((id) => ({
  id: `nishi-shtor-${id}`,
  full: asset(`/images/nishi-shtor/nishi-shtor-${id}.jpeg`),
  thumb: asset(`/images/nishi-shtor/thumbs/nishi-shtor-${id}.jpeg`),
}));

export const NISHI_GALLERY = [...NISHI_ITEMS, ...SHTOR_ITEMS].map(
  (item, index) => ({
    ...item,
    alt: `${TITLE} — пример работы ${index + 1}`,
  }),
);

export const NISHI_COVER = {
  src: asset("/images/nishi/cover/nishi-001.jpeg"),
  width: 960,
  height: 720,
};
