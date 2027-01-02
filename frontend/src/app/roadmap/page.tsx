
import {
  BookOpen,
  GitBranch,
  Layers3,
  Target,
} from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function RoadmapPage() {
  return (
    <FeaturePage
      eyebrow="Your learning journey"
      title="Learning roadmap."
      description="A structured learning pathway that connects your goals, knowledge gaps, learning resources and measurable milestones."
      icon={GitBranch}
      capabilities={[
        {
          title: "Learning pathway",
          description:
            "Organise learning objectives into a coherent sequence of milestones.",
          icon: GitBranch,
        },
        {
          title: "Knowledge foundations",
          description:
            "Build prerequisite knowledge before progressing to advanced topics.",
          icon: Layers3,
        },
        {
          title: "Learning objectives",
          description:
            "Define what you should understand and be able to demonstrate.",
          icon: Target,
        },
        {
          title: "Learning resources",
          description:
            "Connect relevant study material to individual learning objectives.",
          icon: BookOpen,
        },
      ]}
    />
  );
}
