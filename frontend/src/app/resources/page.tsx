
import { Archive, BookOpen, FileText, Search } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function ResourcesPage() {
  return (
    <FeaturePage
      eyebrow="Knowledge library"
      title="Learning resources."
      description="A central place for the material, references and knowledge sources that support your learning journey."
      icon={BookOpen}
      capabilities={[
        { title: "Knowledge library", description: "Organise your learning material by subject and domain.", icon: Archive },
        { title: "Document resources", description: "Work with structured documents and technical references.", icon: FileText },
        { title: "Resource discovery", description: "Find relevant material for your current learning objectives.", icon: Search },
        { title: "Knowledge organisation", description: "Keep learning resources connected to the subjects they support.", icon: BookOpen },
      ]}
    />
  );
}
