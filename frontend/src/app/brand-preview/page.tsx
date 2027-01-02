
import { ZeraLogo } from "@/components/brand/zera-logo";
import { ZeraMark } from "@/components/brand/zera-mark";

export default function BrandPreviewPage() {
  return (
    <main className="min-h-screen bg-(--background) p-8 md:p-14">
      <div className="mx-auto max-w-5xl space-y-12">
        <header>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-(--accent)">
            BRAND IDENTITY / 001
          </p>
          <h1 className="text-4xl">Zera Brand Studio</h1>
          <p className="mt-3 text-(--foreground-secondary)">
            Exploring the visual identity of Zera.
          </p>
        </header>

        <section className="rounded-3xl border border-(--border) bg-(--surface) p-8 md:p-12">
          <p className="mb-8 text-xs font-semibold tracking-widest text-(--foreground-muted)">
            PRIMARY LOGO
          </p>
          <ZeraLogo size={58} showDescriptor />
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-[#20211F] p-8 text-white">
            <p className="mb-8 text-xs tracking-widest text-white/50">
              DARK VARIANT
            </p>
            <ZeraLogo size={52} showDescriptor />
          </div>

          <div className="rounded-3xl border border-(--border) bg-[#FFFEFA] p-8 text-[#20211F]">
            <p className="mb-8 text-xs tracking-widest text-black/40">
              LIGHT VARIANT
            </p>
            <ZeraLogo size={52} showDescriptor />
          </div>
        </section>

        <section className="rounded-3xl border border-(--border) bg-(--surface) p-8">
          <p className="mb-8 text-xs font-semibold tracking-widest text-(--foreground-muted)">
            SYMBOL SCALABILITY
          </p>

          <div className="flex flex-wrap items-end gap-10">
            {[20, 28, 40, 56, 80, 112].map((size) => (
              <div key={size} className="flex flex-col items-center gap-3">
                <ZeraMark
                  width={size}
                  height={size}
                  aria-hidden="true"
                />
                <span className="text-xs text-(--foreground-muted)">
                  {size}px
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#20211F] p-8 text-white">
          <p className="mb-8 text-xs tracking-widest text-white/50">
            MONOCHROME SYMBOL
          </p>
          <div className="flex items-center gap-8">
            <ZeraMark
              width={32}
              height={32}
              monochrome
              className="text-white"
            />
            <ZeraMark
              width={56}
              height={56}
              monochrome
              className="text-white"
            />
            <ZeraMark
              width={88}
              height={88}
              monochrome
              className="text-white"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
