
import { Activity, Clock3, FileText, History } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function LogsPage() {
  return (
    <FeaturePage
      eyebrow="Learning history"
      title="Your activity."
      description="A transparent record of learning sessions, assessments and interactions across your workspace."
      icon={History}
      capabilities={[
        { title: "Learning sessions", description: "Review your recorded learning activity.", icon: Clock3 },
        { title: "Assessment history", description: "Keep track of completed assessments and their outcomes.", icon: FileText },
        { title: "Workspace activity", description: "Review meaningful events across your learning environment.", icon: Activity },
        { title: "Progress history", description: "Understand how your learning activity develops over time.", icon: History },
      ]}
    />
  );
}
