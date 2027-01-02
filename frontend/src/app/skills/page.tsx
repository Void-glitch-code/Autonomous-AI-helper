
import { Award, BrainCircuit, Code2, Layers3 } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function SkillsPage() {
  return (
    <FeaturePage
      eyebrow="Technical development"
      title="Your skills."
      description="Understand your technical strengths, identify gaps, and track the development of your engineering capabilities."
      icon={BrainCircuit}
      capabilities={[
        { title: "Skill inventory", description: "Organise your technical competencies across different domains.", icon: Layers3 },
        { title: "Technical proficiency", description: "Assess your understanding through demonstrated knowledge and practical work.", icon: Award },
        { title: "Programming skills", description: "Track your development across languages, frameworks and tools.", icon: Code2 },
        { title: "Growth opportunities", description: "Identify the capabilities that deserve your attention next.", icon: BrainCircuit },
      ]}
    />
  );
}
