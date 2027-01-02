
import { ZeraMark } from "./zera-mark";

type ZeraLogoProps = {
  size?: number;
  showDescriptor?: boolean;
  monochrome?: boolean;
};

export function ZeraLogo({
  size = 36,
  showDescriptor = false,
  monochrome = false,
}: ZeraLogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <ZeraMark
        width={size}
        height={size}
        monochrome={monochrome}
        aria-hidden="true"
      />

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[26px] font-semibold tracking-[-0.07em] ${
            monochrome ? "text-current" : "text-(--foreground)"
          }`}
        >
          zera
          {!monochrome && (
            <span className="text-(--accent)">.</span>
          )}
        </span>

        {showDescriptor && (
          <span className="mt-1.5 text-[8px] font-semibold tracking-[0.19em] text-(--foreground-muted)">
            LEARNING INTELLIGENCE
          </span>
        )}
      </div>
    </div>
  );
}
