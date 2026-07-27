export type Point = [number, number];

export type Project = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /**
   * Hand-traced approximation of the siding/wall area, as one or more
   * polygons in percent-of-image coordinates (0-100, top-left origin).
   * This is a manual estimate, not real object detection — it keeps the
   * color preview off the sky/roof/ground but doesn't precisely cut out
   * every window or door.
   */
  sidingMask: Point[][];
};

export const projects: Project[] = [
  {
    src: "/images/our-work/project-stacey.jpg",
    alt: "Home with Ironstone vinyl siding and Colonial Gray shake accents",
    caption: "Ironstone Siding with Colonial Gray Shake",
    width: 640,
    height: 480,
    sidingMask: [
      [
        [0, 23], [13, 23], [25, 10], [37, 24], [48, 29],
        [100, 19], [100, 78], [0, 78],
      ],
    ],
  },
  {
    src: "/images/our-work/project-ben-adams.jpg",
    alt: "Farmhouse style home with new vinyl siding",
    caption: "Farmhouse Style",
    width: 640,
    height: 480,
    sidingMask: [
      [
        [0, 40], [15, 22], [30, 40], [45, 19], [60, 40],
        [75, 30], [100, 35], [100, 62], [0, 62],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house1.jpg",
    alt: "Home with vinyl siding and Board and Batten accents",
    caption: "Vinyl Siding with Board & Batten",
    width: 691,
    height: 282,
    sidingMask: [
      [
        [0, 55], [10, 40], [22, 55], [35, 42], [50, 30],
        [65, 40], [78, 32], [100, 45], [100, 72], [0, 72],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house3.jpg",
    alt: "Home with vinyl siding, shake, and Board and Batten",
    caption: "Siding, Shake & Board & Batten",
    width: 1013,
    height: 634,
    sidingMask: [
      [
        [0, 45], [8, 5], [20, 42], [35, 38], [50, 25], [62, 3],
        [75, 30], [88, 20], [100, 32], [100, 88], [0, 88],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house5.png",
    alt: "Home with vinyl siding, stone accents, shake, and Board and Batten",
    caption: "Siding, Stone, Shake & Board & Batten",
    width: 1010,
    height: 652,
    sidingMask: [
      [
        [0, 42], [15, 10], [28, 38], [40, 22], [50, 4], [62, 22],
        [72, 15], [85, 30], [100, 25], [100, 88], [0, 88],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house6.png",
    alt: "White home with new siding and black gutters",
    caption: "White Siding with Black Gutters",
    width: 1051,
    height: 518,
    sidingMask: [
      [
        [0, 28], [30, 28], [45, 20], [58, 30], [70, 15],
        [85, 5], [100, 15], [100, 70], [0, 70],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house8.png",
    alt: "Home with blue vinyl siding and Board and Batten accents",
    caption: "Blue Siding with Board & Batten",
    width: 1042,
    height: 542,
    sidingMask: [
      [
        [0, 60], [8, 35], [20, 55], [30, 25], [45, 15], [52, 30],
        [60, 10], [75, 32], [88, 40], [100, 45], [100, 85], [0, 85],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house9.png",
    alt: "Home with Redwood vinyl siding and shake accents",
    caption: "Redwood Siding with Shake",
    width: 692,
    height: 386,
    sidingMask: [
      [
        [0, 60], [15, 45], [30, 50], [48, 35], [62, 42],
        [78, 32], [100, 38], [100, 80], [0, 80],
      ],
    ],
  },
  {
    src: "/images/our-work/project-house10.png",
    alt: "Home with Ironstone siding and black gutters",
    caption: "Ironstone Siding with Black Gutters",
    width: 693,
    height: 440,
    // Mostly brick, not siding — only the two dark board-and-batten
    // gable ends are an actual siding material, so those are the only
    // regions masked here.
    sidingMask: [
      [
        [5, 45], [15, 15], [30, 45],
      ],
      [
        [38, 50], [48, 28], [62, 50],
      ],
    ],
  },
];
