
import { Activity, BrainCircuit, Microscope, Target } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function DiagnosticsPage() {
  return (
    <FeaturePage
      eyebrow="Learning assessment"
      title="Know where you stand."
      description="Evaluate your current understanding, identify knowledge gaps and use evidence to guide your next learning decisions."
      icon={Activity}
      capabilities={[
        { title: "Knowledge assessment", description: "Evaluate understanding across selected technical domains.", icon: BrainCircuit },
        { title: "Gap identification", description: "Identify concepts and prerequisites that need further attention.", icon: Microscope },
        { title: "Performance insights", description: "Review assessment outcomes and areas of difficulty.", icon: Activity },
        { title: "Recommended focus", description: "Prioritise learning objectives based on identified gaps.", icon: Target },
      ]}
    />
  );
}
