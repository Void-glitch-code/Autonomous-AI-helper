
import { useId } from "react";
import type { SVGProps } from "react";

type ZeraMarkProps = SVGProps<SVGSVGElement> & {
  monochrome?: boolean;
};

export function ZeraMark({
  monochrome = false,
  ...props
}: ZeraMarkProps) {
  const id = useId().replace(/:/g, "");
  const gradientId = `zera-gradient-${id}`;

  const stroke = monochrome ? "currentColor" : `url(#${gradientId})`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Zera interlocking loop"
      {...props}
    >
      {!monochrome && (
        <defs>
          <linearGradient
            id={gradientId}
            x1="12"
            y1="12"
            x2="88"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFB36B" />
            <stop offset="0.5" stopColor="#F47B35" />
            <stop offset="1" stopColor="#D9571F" />
          </linearGradient>
        </defs>
      )}

      {/* Continuous interlocking ribbon */}
      <path
        d="M50 16
           C29 16 12 31 12 50
           C12 69 29 84 50 84
           C71 84 88 69 88 50
           C88 31 71 16 50 16
           C39 16 29 24 29 36
           C29 47 39 50 50 50
           C61 50 71 53 71 64
           C71 76 61 84 50 84"
        stroke={stroke}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Over-under crossing detail */}
      <path
        d="M29 36 C29 47 39 50 50 50"
        stroke={monochrome ? "var(--background)" : "#20211F"}
        strokeWidth="15"
        strokeLinecap="round"
      />

      <path
        d="M29 36 C29 47 39 50 50 50"
        stroke={stroke}
        strokeWidth="11"
        strokeLinecap="round"
      />
    </svg>
  );
}
