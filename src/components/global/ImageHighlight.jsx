export default function HighlightSVG() {
  const midX = 1150;
  const midY = 550;

  return (
    <g className="pointer-events-auto group-[&.invisible]:-translate-y-14 group-[&.invisible]:opacity-0 transition-all group-[&.invisible]:duration-0 duration-300 ease-in-out">
      <line
        x1={midX}
        y1={midY}
        x2={midX}
        y2={midY - 150}
        stroke="#3d4d67"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx={midX}
        cy={midY}
        r="12"
        fill="#3d4d67"
        stroke="white"
        strokeWidth="1"
        className="animate-pulse"
      />
      <rect
        x={midX - 50}
        y={midY - 170}
        width="100"
        height="35"
        rx="6"
        fill="#3d4d67"
      />

      <text
        x={midX}
        y={midY - 147}
        textAnchor="middle"
        fontWeight="bold"
        fill="white"
        className="text-xl"
      >
        Durar
      </text>
    </g>
  );
}
