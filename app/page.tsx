import { Suspense } from "react";
import { NeuralOsSection } from "@/components/sections/neural-os-section";
import { NeuralOsSkeleton } from "@/components/ui/neural-os-skeleton";
import { getNeuralOsData } from "@/lib/api/neural-os";

export default function Home() {
  const neuralOsData = getNeuralOsData();

  return (
    <Suspense fallback={<NeuralOsSkeleton />}>
      <NeuralOsSection data={neuralOsData} />
    </Suspense>
  );
}
