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
   * Verified by rendering each polygon over its photo and adjusting
   * until it tracked the actual roofline/ground line, not guessed blind.
   */
  sidingMask: Point[][];
  /**
   * The traced roofline/eave (left-to-right), used to generate a thin
   * gutter-color band right at the roof/wall line, where a gutter is
   * actually mounted — not a guess at the literal few-pixel gutter itself.
   */
  roofline: Point[];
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
        [0, 22], [15, 22], [30, 8], [45, 24], [70, 25],
        [100, 22], [100, 60], [0, 60],
      ],
    ],
    roofline: [[0, 22], [15, 22], [30, 8], [45, 24], [70, 25], [100, 22]],
  },
  {
    src: "/images/our-work/project-ben-adams.jpg",
    alt: "Farmhouse style home with new vinyl siding",
    caption: "Farmhouse Style",
    width: 640,
    height: 480,
    sidingMask: [
      [
        [0, 50], [10, 50], [18, 42], [28, 53], [42, 18], [52, 42],
        [62, 50], [75, 42], [88, 25], [100, 35], [100, 68], [0, 68],
      ],
    ],
    roofline: [
      [0, 50], [10, 50], [18, 42], [28, 53], [42, 18], [52, 42],
      [62, 50], [75, 42], [88, 25], [100, 35],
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
        [0, 36], [12, 18], [22, 42], [32, 12], [44, 50], [50, 46],
        [65, 20], [78, 42], [100, 38], [100, 75], [0, 75],
      ],
    ],
    roofline: [
      [0, 36], [12, 18], [22, 42], [32, 12], [44, 50], [50, 46],
      [65, 20], [78, 42], [100, 38],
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
        [0, 22], [8, 6], [17, 30], [22, 18], [30, 27], [35, 42], [42, 42],
        [50, 3], [62, 27], [70, 20], [78, 10], [88, 27], [100, 22],
        [100, 75], [0, 75],
      ],
    ],
    roofline: [
      [0, 22], [8, 6], [17, 30], [22, 18], [30, 27], [35, 42], [42, 42],
      [50, 3], [62, 27], [70, 20], [78, 10], [88, 27], [100, 22],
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
        [0, 20], [8, 4], [20, 35], [30, 32], [38, 55], [50, 28], [58, 55],
        [65, 10], [75, 30], [88, 32], [100, 22], [100, 88], [0, 88],
      ],
    ],
    roofline: [
      [0, 20], [8, 4], [20, 35], [30, 32], [38, 55], [50, 28], [58, 55],
      [65, 10], [75, 30], [88, 32], [100, 22],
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
        [0, 22], [25, 15], [45, 20], [55, 35], [70, 25],
        [88, 5], [100, 15], [100, 72], [0, 72],
      ],
    ],
    roofline: [[0, 22], [25, 15], [45, 20], [55, 35], [70, 25], [88, 5], [100, 15]],
  },
  {
    src: "/images/our-work/project-house8.png",
    alt: "Home with blue vinyl siding and Board and Batten accents",
    caption: "Blue Siding with Board & Batten",
    width: 1042,
    height: 542,
    sidingMask: [
      [
        [0, 58], [8, 48], [18, 62], [25, 33], [35, 52], [42, 42], [50, 58],
        [56, 12], [62, 45], [68, 37], [78, 50], [88, 45], [100, 48],
        [100, 88], [0, 88],
      ],
    ],
    roofline: [
      [0, 58], [8, 48], [18, 62], [25, 33], [35, 52], [42, 42], [50, 58],
      [56, 12], [62, 45], [68, 37], [78, 50], [88, 45], [100, 48],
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
        [0, 46], [15, 35], [24, 22], [35, 38], [48, 52], [58, 35],
        [65, 26], [75, 40], [100, 50], [100, 82], [0, 82],
      ],
    ],
    roofline: [
      [0, 46], [15, 35], [24, 22], [35, 38], [48, 52], [58, 35],
      [65, 26], [75, 40], [100, 50],
    ],
  },
  {
    src: "/images/our-work/project-house10.png",
    alt: "Home with Ironstone siding and black gutters",
    caption: "Ironstone Siding with Black Gutters",
    width: 693,
    height: 440,
    // This house is almost entirely brick, not vinyl siding. Only one
    // gable end (the dark one, center) is an actual siding material —
    // the other light-colored gable is brick, so it's excluded here
    // rather than mislabeling brick as re-colorable siding.
    sidingMask: [[[42, 50], [50, 35], [60, 50]]],
    roofline: [[0, 58], [30, 57], [55, 51], [68, 57], [100, 61]],
  },
];
