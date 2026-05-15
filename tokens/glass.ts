export const glassTokens = {
  base:
    "glass-surface border border-white/15 bg-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-2xl backdrop-saturate-[180%]",
  focused:
    "glass-surface glass-surface--focused border border-white/25 bg-white/[0.12] shadow-[0_28px_90px_rgba(0,0,0,0.42)] backdrop-blur-3xl backdrop-saturate-[210%]",
  muted:
    "glass-surface border border-white/10 bg-white/[0.055] shadow-[0_16px_52px_rgba(0,0,0,0.28)] backdrop-blur-xl backdrop-saturate-[150%]",
} as const;

export type GlassTone = keyof typeof glassTokens;
