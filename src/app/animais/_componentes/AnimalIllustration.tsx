import type { CatalogGroup } from "@/types/catalog";
export function AnimalIllustration({
  group,
}: {
  group: CatalogGroup;
}): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 240 150"
      width="100%"
      height="100%"
      role="img"
      aria-label="Ilustração do grupo, sem identificação de espécie"
    >
      <g
        fill="none"
        stroke="#46634e"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {group === "cobra" ? (
          <>
            <path d="M60 111c-32-13-16-42 21-39 25 2 69 39 92 15 26-27-14-35-27-22-18 19 14 43 44 28M83 78c-24-26-8-58 16-47 27 12 4 39 25 39" />
            <path d="M89 30l12-8 15 11-11 12z" fill="#46634e" />
            <circle cx="108" cy="31" r="1" stroke="white" />
          </>
        ) : group === "escorpiao" ? (
          <>
            <ellipse cx="116" cy="92" rx="17" ry="25" fill="#dce7d9" />
            <path d="M100 91L73 72 58 53M133 91l24-19 15-22M101 96l-27 6-9 15M102 109l-20 12M131 100l25 11 4 14M130 112l16 13M121 118c47 15 77-2 72-35-3-22-28-36-35-22l9 10" />
            <path d="M57 54l-12-17 19 5 5-18 8 15-9 26M174 51l-4-19 14 12 11-12-1 19-17 10" />
          </>
        ) : group === "aranha" ? (
          <>
            <ellipse cx="120" cy="72" rx="18" ry="23" fill="#dce7d9" />
            <circle cx="120" cy="103" r="11" />
            <path d="M103 60L80 40 61 31M103 72L71 61 50 70M104 86l-34 3-23 22M110 104l-25 19-5 15M137 60l23-20 19-9M137 72l32-11 21 9M136 86l34 3 23 22M130 104l25 19 5 15" />
          </>
        ) : group === "lacraia" || group === "lagarta" ? (
          <>
            <path
              d="M55 103c19-40 41-25 67-27 31-3 32-29 67-22"
              strokeWidth="21"
            />
            <path
              d="M65 89l-9-12M81 83l-5-14M98 85l-1-14M117 87l3-16M139 80l8-14M158 66l10-12M66 110l-9 13M86 103l-3 14M106 102v15M126 100l8 10M150 87l9 7M170 72l9 9"
              strokeWidth={group === "lagarta" ? "2" : "3"}
            />
            <path d="M188 53l9-17M191 57l18-2" />
            <circle cx="185" cy="52" r="2" stroke="white" />
          </>
        ) : (
          <>
            <ellipse
              cx="124"
              cy="89"
              rx="18"
              ry="29"
              fill={group === "formiga" ? "#dce7d9" : "#ead7a6"}
            />
            <circle cx="120" cy="51" r="10" fill="#dce7d9" />
            <path d="M113 45l-11-15M125 43l8-15M110 70L86 59 71 75M108 88l-31 2-13 18M109 103l-21 19M138 70l22-11 16 16M142 87l27 4 14 18M137 105l23 18" />
            {group !== "formiga" && (
              <>
                <path
                  d="M106 69C58 27 66 91 105 84M139 70c48-41 44 23 3 14"
                  strokeWidth="2"
                />
                <path d="M111 87h26M113 102h23" />
              </>
            )}
          </>
        )}
      </g>
    </svg>
  );
}
