
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

type FeaturePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  capabilities: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[];
};

export function FeaturePage({
  eyebrow,
  title,
  description,
  icon: Icon,
  capabilities,
}: FeaturePageProps) {
  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-10">
        <section>
          <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[1.8px] text-(--accent-hover)">
            <Sparkles size={14} />
            {eyebrow}
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <h1>{title}</h1>
              <p className="mt-4 text-sm leading-7 text-(--foreground-secondary)">
                {description}
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-(--accent-soft) text-(--accent)">
              <Icon size={25} />
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {capabilities.map((item, index) => {
            const ItemIcon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-(--border) bg-(--surface) p-6 transition duration-200 hover:-translate-y-1 hover:border-[#efbd9c] hover:shadow-(--shadow-soft)"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold text-(--foreground-muted)">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ItemIcon
                    size={19}
                    className="text-(--accent)"
                  />
                </div>

                <h2 className="mt-7 text-lg">{item.title}</h2>
                <p className="mt-2 text-xs leading-6 text-(--foreground-secondary)">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-(--foreground-muted)">
                  <span>Feature foundation</span>
                  <ArrowUpRight size={14} />
                </div>
              </article>
            );
          })}
        </section>

        <div className="rounded-2xl border border-dashed border-(--border-strong) bg-(--surface) p-6">
          <p className="text-xs font-bold uppercase tracking-[1.5px] text-(--foreground-muted)">
            Integration status
          </p>
          <p className="mt-2 text-sm text-(--foreground-secondary)">
            This interface is being established. Live functionality and
            backend integration will be added and verified feature by feature.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
