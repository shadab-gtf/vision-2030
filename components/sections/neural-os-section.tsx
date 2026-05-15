import { NeuralOsRuntime } from "@/system/neural-os-runtime";
import type { NeuralOsPayload } from "@/types/neural-os";

interface NeuralOsSectionProps {
  data: Promise<NeuralOsPayload>;
}

export async function NeuralOsSection({ data }: NeuralOsSectionProps) {
  const payload = await data;

  return <NeuralOsRuntime payload={payload} />;
}
