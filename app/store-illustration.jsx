"use client";

import { useEffect, useRef } from "react";

const illustrations = {
  ink: {
    shapes: [
      "M46 29 L56 24 L64 24 L74 29 L89 38 L103 94 L92 97 L81 58 L85 105 Q68 111 60 102 Q51 111 35 105 L39 58 L28 97 L17 94 L31 38 Z",
      "M46 29 L43 37 L49 39 L45 44 L60 65 L53 31 Z",
      "M74 29 L77 37 L71 39 L75 44 L60 65 L67 31 Z",
      "M37 81 L49 81 L49 86 L37 86 Z M72 81 L83 81 L83 86 L72 86 Z",
    ],
    details: [
      "M55 15 C54 8 65 7 65 14 C65 18 60 18 60 23",
      "M41 33 L55 24 Q60 22 65 24 L79 33 M53 32 Q60 35 67 32",
      "M39 58 L34 42 M81 58 L86 42 M60 65 L60 102",
      "M23 90 L24 90 M25 85 L26 85 M95 90 L97 90 M94 85 L95 85",
      "M63 74 L64 74 M63 83 L64 83 M63 92 L64 92",
    ],
  },
  lavender: {
    shapes: [
      "M23 60 V54 C23 45 28 40 36 40 H58 C66 40 71 45 71 54 V60 L66 76 H28 Z",
      "M29 89 L26 101 H30 L35 90 Z M59 90 L64 101 H68 L65 89 Z",
      "M18 72 C16 66 13 61 17 58 C22 54 28 57 30 63 L34 76 H60 L64 63 C66 57 72 54 77 58 C81 61 78 66 76 72 L73 83 C72 89 69 91 63 91 H31 C25 91 22 89 21 83 Z",
      "M32 75 Q32 69 39 69 H55 Q62 69 62 75 V79 Q62 81 59 81 H35 Q32 81 32 79 Z",
      "M87 14 H104 L110 36 H81 Z",
      "M86 101 Q86 97 91 97 H100 Q105 97 105 101 Z",
    ],
    details: [
      "M13 102 H114 M95.5 36 V97 M101 36 V49 M100.5 50 H101.5",
      "M26 56 Q32 55 35 62 L37 69 M68 56 Q62 55 59 62 L57 69",
      "M21 62 Q23 61 25 65 L28 77 M73 62 Q71 61 69 65 L66 77 M27 85 Q29 88 34 88 H60 Q65 88 67 85",
    ],
  },
  slate: {
    shapes: [
      "M65 36 L82 19 Q88 13 92 17 Q96 21 91 27 L76 44 Z",
      "M58 31 L79 50 L72 57 L51 38 Z",
      "M58 44 L66 51 L39 78 L33 80 L28 87 Q26 89 24 86 L29 78 L31 73 Z",
      "M56 89 Q56 85 61 85 H96 Q101 85 101 89 V105 Q101 110 96 110 H61 Q56 110 56 105 Z",
      "M60 85 V79 H97 V85 M62 79 Q63 73 76 72 Q84 71 85 65 Q92 69 94 79",
      "M62 91 H95 V104 H62 Z",
      "M27 93 Q21 100 22 105 Q23 110 27 109 Q33 109 33 104 Q33 101 27 93 Z",
    ],
    details: [
      "M27 41 Q33 40 34 32 Q35 40 42 41 Q35 42 34 50 Q33 42 27 41 Z",
      "M92 59 Q96 58 97 54 Q98 58 102 59 Q98 60 97 64 Q96 60 92 59 Z",
      "M34 77 L60 51 M60 34 L76 48",
    ],
  },
};

export default function StoreIllustration({ tone }) {
  const canvas = useRef(null);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;

    context.setTransform(3, 0, 0, 3, 0, 0);
    context.clearRect(0, 0, 120, 116);
    context.lineCap = "round";
    context.lineJoin = "round";

    if (tone === "lavender") {
      const beam = context.createLinearGradient(94, 36, 98, 91);
      beam.addColorStop(0, "#eee3ff48");
      beam.addColorStop(0.55, "#eee3ff19");
      beam.addColorStop(1, "#eee3ff00");
      context.fillStyle = beam;
      context.fill(new Path2D("M85 36 H107 L119 91 H67 Z"));
    }

    const fill = context.createLinearGradient(36, 16, 86, 108);
    fill.addColorStop(0, "#f5f6ff33");
    fill.addColorStop(0.55, "#acb4cf26");
    fill.addColorStop(1, "#969eb01a");
    context.fillStyle = fill;
    context.strokeStyle = "#e0e2ee";
    context.lineWidth = 1.36;

    const { shapes, details } = illustrations[tone];
    for (const outline of shapes) {
      const path = new Path2D(outline);
      context.fill(path);
      context.stroke(path);
    }

    context.strokeStyle = "#d1d6e5";
    context.lineWidth = 1.05;
    for (const detail of details) context.stroke(new Path2D(detail));
  }, [tone]);

  return <canvas ref={canvas} className="store-type-illustration" width={360} height={348} aria-hidden="true"/>;
}
