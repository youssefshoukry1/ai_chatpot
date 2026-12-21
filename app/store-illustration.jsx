"use client";

import { useEffect, useRef } from "react";

const illustrations = {
  electronics: {
    shapes: ["M18 67V54a42 42 0 0 1 84 0v13h-7V54a35 35 0 0 0-70 0v13Z", "M30 54Q10 55 11 77Q12 94 30 96ZM90 54Q110 55 109 77Q108 94 90 96Z","M28 56Q28 49 36 51L42 91Q43 101 34 99ZM92 56Q92 49 84 51L78 91Q77 101 86 99Z"],
    details: ["M17 70v10m86-10v10M48 70v7m6-14v21m6-29v37m6-29v21m6-14v7"],
  },
  sports: {
    shapes: ["M7 77a23 23 0 1 0 46 0a23 23 0 1 0-46 0M67 77a23 23 0 1 0 46 0a23 23 0 1 0-46 0","M30 77L46 43L78 40L58 77Z"],
    details: ["M90 77L74 25H88Q99 29 88 35M58 77L41 28M32 27H51L37 31ZM52 77a6 6 0 1 0 12 0a6 6 0 1 0-12 0M58 77l6 10h8M26 77h8m52 0h8M9 101h102"],
  },
  coffee: {
    shapes: ["M17 45H88V62Q88 90 62 94H43Q17 90 17 62ZM88 50H98C121 50 108 84 82 81L85 74C102 74 108 57 97 57H88Z","M7 94H109L96 101H20Z"],
    details: ["M38 36C50 26 28 23 40 12M53 36C65 26 43 20 55 8M68 36C80 26 58 23 70 12M24 54v9q0 13 10 18M45 75C36 60 55 51 61 64C67 78 51 84 45 75ZM46 75Q57 73 58 61"],
  },
  jewelry: {
    shapes: ["M22 66a38 38 0 1 0 76 0a38 38 0 1 0-76 0M29 66a31 31 0 1 1 62 0a31 31 0 1 1-62 0","M32 23L44 10H76L88 23L60 50Z"],
    details: ["M32 23H88M60 50L48 23L60 10L72 23ZM44 10L48 23M76 10L72 23M96 31l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM18 30V44M11 37H25"],
  },
  pets: {
    shapes: ["M29 58Q30 30 60 30Q90 30 91 58V81Q90 102 60 102Q30 102 29 81Z","M42 34Q19 8 11 61Q7 94 30 72ZM78 34Q101 8 109 61Q113 94 90 72Z","M52 72Q60 68 68 72Q60 86 52 72Z"],
    details: ["M43 60a2 3 0 1 0 4 0a2 3 0 1 0-4 0M73 60a2 3 0 1 0 4 0a2 3 0 1 0-4 0M60 78V84Q52 92 46 83M60 84Q68 92 74 83M54 89Q60 105 66 89M43 50l6-2m22 0 6 2"],
  },
  Landmark: {
    shapes: [
      "M12 38L60 12L108 38V43H12Z M16 88H104V95H16Z M10 95H110V102H10Z",
      ...[22,44,66,88].map(x => `M${x} 43h10v45h-10z`),
    ],
    details: ["M24 35L60 17L96 35Z M56 28a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M18 48H102 M18 83H102"],
  },
  Newspaper: {
    shapes: ["M17 25H91V90Q91 99 100 99H26Q17 99 17 90Z", "M91 38H107V91Q107 99 99 99Q91 99 91 91Z", "M25 47H54V70H25Z"],
    details: ["M26 34H83M26 39H83M61 49H83M61 56H83M61 63H78M61 70H83M25 78H83M25 85H83M25 92H68M99 46V91M25 68L36 56L42 62L47 58L54 67"],
  },
  Factory: {
    shapes: ["M81 63L85 19H97L101 63Z", "M13 99V43L40 59V43L68 59V43L96 59H107V99Z", "M76 99V74H97V99Z"],
    details: ["M8 100H112M85 26H97M84 33H98M22 70H32V82H22ZM40 70H50V82H40ZM58 70H68V82H58ZM76 80H97M76 86H97M76 92H97"],
  },
  Plane: {
    shapes: ["M17 79L24 74L39 78L58 56L19 36L26 30L76 39L94 21Q108 11 104 25L82 48L90 97L84 103L63 65L42 84L45 100L39 105L31 88Z"],
    details: ["M39 78L32 88L42 84M58 56L76 39M63 65L82 48M47 34L53 28L57 31L53 35M86 70L92 65L95 69L87 77M12 101L22 91M19 108L29 98"],
  },
  Sun: {
    shapes: ["M25 54H95L109 91H11Z", "M46 32a14 14 0 1 0 28 0a14 14 0 1 0 -28 0", "M55 91V101H42V105H78V101H65V91"],
    details: ["M60 9V13M39 12L45 18M81 12L75 18M34 32H41M79 32H87M39 50L45 45M81 50L75 45M42 54L35 91M60 54V91M78 54L85 91M21 65H99M16 77H104"],
  },
  GraduationCap: {
    shapes: ["M29 51V78Q60 98 91 78V51Z", "M8 43L60 19L112 43L60 68Z", "M101 76Q105 67 109 76L111 91H99Z"],
    details: ["M60 43L105 48V72M56 43Q60 39 64 43Q60 47 56 43ZM29 72Q60 92 91 72M8 43V48L60 73L112 48V43"],
  },
  Users: {
    shapes: ["M12 83V74Q12 56 32 56Q41 56 45 63L34 83Z M108 83V74Q108 56 88 56Q79 56 75 63L86 83Z", "M21 40a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M77 40a11 11 0 1 0 22 0a11 11 0 1 0 -22 0", "M45 42a15 15 0 1 0 30 0a15 15 0 1 0 -30 0M31 98V86Q31 64 60 64Q89 64 89 86V98Z"],
    details: ["M46 66L60 80L74 66M44 86V98M76 86V98M22 74V83M98 74V83"],
  },
  ShoppingCart: {
    shapes: ["M22 36H108L97 73H33Z", "M35 94a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M82 94a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", "M44 36V21H83V36M60 21V30H67V21"],
    details: ["M9 19H17L36 83H99M27 48H104M30 61H100M41 36L47 73M65 36V73M89 36L83 73"],
  },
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
