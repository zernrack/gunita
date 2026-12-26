import type { SVGProps } from "react";
const glyphs = {
  house: "M1 7h2V5h2V3h2V1h2v2h2v2h2v2h2v2h-2v6H9v-5H7v5H3V9H1Z",
  arrow: "M2 7h9V5H9V3h2v2h2v2h2v2h-2v2h-2v2H9v-2h2V9H2z",
  down: "M2 5h2v2h2v2h4V7h2V5h2v2h-2v2h-2v2H6V9H4V7H2z",
  back: "M14 7H5V5h2V3H5v2H3v2H1v2h2v2h2v2h2v-2H5V9h9Z",
  sprout: "M1 4h4v1h2v2h1V5h1V3h2V2h4v4h-1v1h-2v1H9v5h4v2H3v-2h4v-3H4V9H2V8H1Z",
  plus: "M7 2h2v5h5v2H9v5H7V9H2V7h5Z",
  minus: "M2 7h12v2H2Z",
  play: "M4 2h2v1h2v2h2v1h2v1h2v2h-2v1h-2v1H8v2H6v1H4Z",
  pause: "M4 2h3v12H4Zm5 0h3v12H9Z",
  list: "M1 3h2v2H1zm4 0h10v2H5ZM1 7h2v2H1zm4 0h10v2H5ZM1 11h2v2H1zm4 0h10v2H5Z",
  center:
    "M7 0h2v2h4v1h1v4h2v2h-2v4h-1v1H9v2H7v-2H3v-1H2V9H0V7h2V3h1V2h4ZM4 4v8h8V4Zm2 2h4v4H6Z",
  reset:
    "M1 1h2v3h1V3h2V2h6v1h2v2h1v6h-1v2h-2v1H6v-1H4v-2h2v1h6v-2h1V6h-1V4H6v1H5v1h3v2H1Z",
  lock: "M5 1h6v2h1v4h2v8H2V7h2V3h1Zm1 2v4h4V3zm1 6v4h2V9Z",
  close:
    "M2 2h2v2h2v2h4V4h2V2h2v2h-2v2h-2v4h2v2h2v2h-2v-2h-2v-2H6v2H4v2H2v-2h2v-2h2V6H4V4H2Z",
};
export function PixelIcon({
  name,
  size = 20,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: keyof typeof glyphs;
  size?: number;
}) {
  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path fillRule="evenodd" d={glyphs[name]} />
    </svg>
  );
}
