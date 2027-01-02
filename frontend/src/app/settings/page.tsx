
import { Bell, Database, Settings2, UserRound } from "lucide-react";
import { FeaturePage } from "@/components/ui/feature-page";

export default function SettingsPage() {
  return (
    <FeaturePage
      eyebrow="Workspace configuration"
      title="Settings."
      description="Manage your workspace preferences, account configuration and learning environment."
      icon={Settings2}
      capabilities={[
        { title: "Profile", description: "Manage your personal workspace information.", icon: UserRound },
        { title: "Preferences", description: "Configure your preferred workspace experience.", icon: Settings2 },
        { title: "Notifications", description: "Manage learning and workspace notification preferences.", icon: Bell },
        { title: "Data configuration", description: "Review workspace data and integration settings.", icon: Database },
      ]}
    />
  );
}
