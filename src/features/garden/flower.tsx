import { useState } from "react";
import Image from "next/image";
import { spritePath, type Species } from "./model";

export function PixelFlower({ flower }: { flower: Species }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <Flower flower={flower} />
  ) : (
    <Image
      unoptimized
      src={spritePath(flower)}
      width={72}
      height={96}
      alt=""
      style={{ imageRendering: "pixelated" }}
      onError={() => setFailed(true)}
    />
  );
}

function Petals({
  count,
  color,
  length,
  width,
  offset = 0,
}: {
  count: number;
  color: string;
  length: number;
  width: number;
  offset?: number;
}) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i * 360) / count + offset})`}>
      <path
        fill={color}
        stroke="#622223"
        strokeOpacity=".16"
        strokeWidth=".7"
        d={`M0 2 Q${-width * 1.55} ${-length} 0 ${-length} Q${width * 1.55} ${-length} 0 2`}
      />
      <path d={`M0 0 L-2 ${-length * 0.8} 1 -5Z`} fill="#fff" opacity=".32" />
    </g>
  ));
}

function Head({ flower }: { flower: Species }) {
  switch (flower) {
    case "Rose":
      return (
        <>
          <Petals count={6} color="#ba2243" length={29} width={21} />
          <Petals
            count={5}
            color="#f54a60"
            length={24}
            width={20}
            offset={25}
          />
          <path
            fill="#b71c45"
            stroke="#ff9786"
            strokeWidth="3"
            d="M-16 -6Q-3 -26 12 -12Q26 7 4 13Q-14 16 -12 0Q-6 -13 5 -5Q10 4 0 5L-4 0"
          />
        </>
      );
    case "Sunflower":
      return (
        <>
          <Petals count={16} color="#ec8116" length={33} width={8} />
          <Petals count={15} color="#ffcf24" length={31} width={7} offset={9} />
          <circle r="14" fill="#67351c" stroke="#bc6016" strokeWidth="3" />
          <circle
            r="10"
            stroke="#efa327"
            strokeDasharray="2 3"
            strokeWidth="3"
            fill="#492a1a"
          />
        </>
      );
    case "Tulip":
      return (
        <>
          <path
            fill="#ce3755"
            d="M-20 -6L0 -29L20 -7Q20 23 0 24Q-19 21 -20 -6"
          />
          <path fill="#ff7965" d="M-23 -23Q13 -4 11 21Q-26 33 -23 -23" />
          <path fill="#ffa279" d="M23 -26Q27 26 -6 23Q-2 -6 23 -26" />
        </>
      );
    case "Lavender":
      return [-1, 0, 1].map((i) => (
        <g
          key={i}
          transform={`rotate(${i * 21} 0 36) translate(0,${i ? 7 : 0})`}
        >
          <path stroke="#46642e" strokeWidth="3" d="M0 38V-20" />
          {Array.from({ length: 8 }, (_, n) => (
            <ellipse
              key={n}
              cx={n % 2 ? 4 : -4}
              cy={9 - 5 * n}
              rx="5"
              ry="8"
              transform={`rotate(${n % 2 ? 35 : -35} ${n % 2 ? 4 : -4} ${9 - 5 * n})`}
              fill={
                ["#6f439f", "#8e5ad4", "#b58bf5", "#e1beff"][Math.floor(n / 2)]
              }
            />
          ))}
        </g>
      ));
    case "Sampaguita":
      return (
        <>
          <Petals count={7} color="#eeeacf" length={30} width={17} />
          <Petals
            count={6}
            color="#fffef1"
            length={22}
            width={14}
            offset={35}
          />
          <Petals count={5} color="#fff8cc" length={12} width={8} />
          <circle r="4" fill="#e3a635" />
        </>
      );
    case "Daisy":
      return (
        <>
          <Petals count={13} color="#fffdf7" length={29} width={8} />
          <circle r="10" fill="#ffb413" stroke="#dc8222" strokeWidth="2" />
          <ellipse cy="-4" rx="6" ry="3" fill="#ffe27c" />
        </>
      );
  }
}

export function Flower({ flower }: { flower: Species }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 84 110" width="84" height="110">
      <path
        d="M43 104Q37 81 43 34"
        stroke="#285735"
        strokeWidth="5"
        fill="none"
      />
      <path
        fill="#24653e"
        d="M42 92Q13 94 7 61Q36 60 42 92M41 80Q45 54 77 58Q72 81 41 80"
      />
      <path
        fill="#81aa40"
        d="M41 91L7 61Q36 60 41 91M41 80L77 58Q72 81 41 80"
      />
      <path fill="#bada52" d="M42 101Q52 80 69 85L42 101" />
      <g transform="translate(42 36)">
        <Head flower={flower} />
      </g>
    </svg>
  );
}
