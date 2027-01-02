
import { Code2, GraduationCap, MessageSquare, Target } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function InterviewsPage() {
  return (
    <FeaturePage
      eyebrow="Career preparation"
      title="Interview preparation."
      description="Develop the technical knowledge, problem-solving ability and communication skills needed to perform in engineering interviews."
      icon={GraduationCap}
      capabilities={[
        { title: "Technical questions", description: "Practise questions across computer science and engineering domains.", icon: MessageSquare },
        { title: "Coding practice", description: "Strengthen programming and algorithmic problem-solving.", icon: Code2 },
        { title: "Concept assessment", description: "Evaluate how clearly you understand and explain technical subjects.", icon: Target },
        { title: "Interview readiness", description: "Identify preparation gaps and areas requiring further practice.", icon: GraduationCap },
      ]}
    />
  );
}
