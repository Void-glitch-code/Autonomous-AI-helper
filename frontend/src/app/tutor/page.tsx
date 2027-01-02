
import { BrainCircuit, BookOpen, MessageSquare, Network } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function TutorPage() {
  return (
    <FeaturePage
      eyebrow="Intelligent learning"
      title="Your AI tutor."
      description="An interactive learning environment for exploring concepts, asking questions and developing a deeper technical understanding."
      icon={BrainCircuit}
      capabilities={[
        { title: "Concept exploration", description: "Break down difficult technical concepts into understandable explanations.", icon: BookOpen },
        { title: "Contextual conversations", description: "Explore follow-up questions while maintaining learning context.", icon: MessageSquare },
        { title: "Knowledge retrieval", description: "Ground learning conversations in relevant knowledge resources.", icon: Network },
        { title: "Learning assistance", description: "Use guided explanations to work through unfamiliar topics.", icon: BrainCircuit },
      ]}
    />
  );
}
