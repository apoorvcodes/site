/**
 * Photos live in public/photos/. Images are shown at their own aspect ratio.
 * width/height are the file's pixel size (used to reserve space and avoid layout shift).
 */
export interface Photo {
  src: string
  /** Which set it belongs to: photos I've taken, or me making things. */
  set?: "photos" | "making"
  alt: string
  caption?: string
  meta?: string
  width: number
  height: number
}

/** Photos I've taken. */
export const photos: Photo[] = [
  {
    src: "/photos/sf/golden-gate.jpg",
    alt: "The Golden Gate Bridge across the water at dusk, scrub and grass in the foreground",
    caption: "Golden Gate",
    meta: "SF",
    width: 1024,
    height: 768,
  },
  {
    src: "/photos/sf/downtown.jpg",
    alt: "A narrow downtown street between tall buildings, a white tower lit against clouds",
    caption: "Downtown",
    meta: "SF",
    width: 768,
    height: 1024,
  },
  {
    src: "/photos/sf/wires.jpg",
    alt: "Power lines crossing a bright blue sky full of clouds above a street corner",
    caption: "Wires",
    meta: "SF",
    width: 1024,
    height: 768,
  },
  {
    src: "/photos/sf/contrails.jpg",
    alt: "A tree-lined street in deep blue light, the sun low and contrails crossing the sky",
    caption: "Contrails",
    meta: "SF",
    width: 768,
    height: 1024,
  },
  {
    src: "/photos/sf/waterfront.jpg",
    alt: "People on a waterfront promenade in late golden light, autumn trees behind",
    caption: "Waterfront",
    meta: "SF",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photos/sf/geraniums.jpg",
    alt: "Red geraniums backlit by the sun under a dark awning",
    caption: "Geraniums",
    meta: "SF",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photos/sf/the-bay.jpg",
    alt: "The bay under a pale sky, hills on the far shore, red flowers in the foreground",
    caption: "The bay",
    meta: "SF",
    width: 1024,
    height: 768,
  },
  {
    src: "/photos/sf/rooftop.jpg",
    alt: "An American flag on a rooftop against a clear evening sky",
    caption: "Rooftop",
    meta: "SF",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photos/sf/low-sun.jpg",
    alt: "The sun flaring low between trees over a parked car",
    caption: "Low sun",
    meta: "SF",
    width: 1600,
    height: 1200,
  },
]

/** Me making things. */
export const workshop: Photo[] = [
  {
    src: "/photos/making/me-and-a-prototype.jpg",
    alt: "Apoorv leaning on a desk next to an open speaker prototype with a circuit board inside",
    caption: "Me and a prototype",
    width: 1086,
    height: 1448,
  },
  {
    src: "/photos/making/opened-up.jpg",
    alt: "Two speaker enclosures on a desk, one open with a Raspberry Pi and wiring inside",
    caption: "Opened up",
    width: 1024,
    height: 768,
  },
  {
    src: "/photos/making/on-the-desk.jpg",
    alt: "A cylindrical speaker prototype beside a microphone on a dim desk",
    caption: "On the desk",
    width: 768,
    height: 1024,
  },
  {
    src: "/photos/making/the-workshop.jpg",
    alt: "A workshop with benches, monitors, cameras on stands and shelves of parts",
    caption: "The workshop",
    width: 768,
    height: 1024,
  },
  {
    src: "/photos/making/parts-day-one.jpg",
    alt: "A speaker prototype on a mattress, opened boxes of parts and cables on the floor",
    caption: "Parts, day one",
    width: 576,
    height: 1024,
  },
  {
    src: "/photos/making/late-night.jpg",
    alt: "A terminal glowing in a dark room, a lit office behind it late at night",
    caption: "Late night",
    width: 768,
    height: 1024,
  },
]
