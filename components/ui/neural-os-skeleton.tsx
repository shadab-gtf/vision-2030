import { GlassSurface } from "@/glass/glass-surface";

export function NeuralOsSkeleton() {
  return (
    <main className="neural-skeleton" aria-label="Loading neural ambient OS">
      <svg aria-hidden="true" className="neural-skeleton__field" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="skeletonLine" x1="0%" x2="100%" y1="0%" y2="0%">
            <stop offset="0%" stopColor="#7df9ff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#ff7ab6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8fffcb" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M-20 420 C 180 190 370 650 570 360 S 910 180 1220 390"
          fill="none"
          stroke="url(#skeletonLine)"
          strokeWidth="38"
        />
      </svg>
      <GlassSurface className="neural-skeleton__island" tone="muted">
        <span />
        <span />
      </GlassSurface>
      <GlassSurface className="neural-skeleton__node neural-skeleton__node--a" tone="muted">
        <span />
      </GlassSurface>
      <GlassSurface className="neural-skeleton__node neural-skeleton__node--b" tone="muted">
        <span />
      </GlassSurface>
      <GlassSurface className="neural-skeleton__node neural-skeleton__node--c" tone="muted">
        <span />
      </GlassSurface>
      <GlassSurface className="neural-skeleton__dock" tone="muted">
        <span />
        <span />
        <span />
        <span />
      </GlassSurface>
    </main>
  );
}
