import type { AmbientMetric } from "@/types/neural-os";

interface AmbientSvgFieldProps {
  metrics: AmbientMetric[];
}

export function AmbientSvgField({ metrics }: AmbientSvgFieldProps) {
  return (
    <svg
      aria-hidden="true"
      className="ambient-svg-field"
      preserveAspectRatio="none"
      viewBox="0 0 1200 800"
    >
      <defs>
        <filter id="ambientBlur">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <linearGradient id="ambientStroke" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#7df9ff" stopOpacity="0.8" />
          <stop offset="38%" stopColor="#ff7ab6" stopOpacity="0.42" />
          <stop offset="68%" stopColor="#ffd166" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#8fffcb" stopOpacity="0.62" />
        </linearGradient>
      </defs>
      <path
        d="M-40 500 C 180 220, 310 650, 520 360 S 890 120, 1240 370"
        filter="url(#ambientBlur)"
        opacity="0.34"
        stroke="url(#ambientStroke)"
        strokeWidth="58"
      />
      <path
        d="M-80 170 C 210 40, 330 290, 530 160 S 880 40, 1280 250"
        opacity="0.36"
        stroke="url(#ambientStroke)"
        strokeDasharray="12 24"
        strokeLinecap="round"
        strokeWidth="1.4"
      />
      {metrics.map((metric, index) => {
        const cx = 150 + index * 270;
        const cy = index % 2 === 0 ? 610 : 130;
        const radius = 42 + metric.intensity * 55;

        return (
          <g key={metric.id} opacity={0.18 + metric.intensity * 0.42}>
            <circle
              cx={cx}
              cy={cy}
              fill="none"
              r={radius}
              stroke="url(#ambientStroke)"
              strokeDasharray={`${10 + index * 2} ${18 + index * 4}`}
              strokeWidth="1.2"
            />
            <circle cx={cx} cy={cy} fill="#ffffff" r="2.5" />
          </g>
        );
      })}
    </svg>
  );
}
