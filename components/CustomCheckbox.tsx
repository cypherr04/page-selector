// components/CustomCheckbox.tsx
"use client";

type CustomCheckboxProps = {
  checked: boolean;
};

export default function CustomCheckbox({ checked }: CustomCheckboxProps) {
  return (
    <div className="relative w-[25px] h-[25px] group">
      {/* Group 560 (container for absolute layers) */}
      <div className="absolute inset-0">
        {/* Vector 128 — hidden (kept as invisible per spec) */}
        <div className="absolute left-[24%] right-[20%] top-[32%] bottom-[32.8%] invisible border border-[#E3E3E3]" />

        {/* Rectangle 2147 — blue background (10% opacity) + 3px blue border when checked */}
        {checked && (
          <div className="absolute inset-0 bg-[#2469F6] opacity-[0.1] border-[3px] border-[#2469F6] rounded-[6px] group-hover:border-[#5087F8]" />
        )}

        {/* Rectangle 2146 — main filled blue box when checked */}
        {checked && (
          <div className="absolute inset-0 bg-[#2469F6] rounded-[6px] group-hover:bg-[#5087F8]" />
        )}

        {/* Unchecked: light gray outline box (matches Figma) */}
        {!checked && (
          <div className="absolute inset-0 border border-[#E3E3E3] rounded-[6px]" />
        )}

        {/* Vector 141 — actual white checkmark (SVG), positioned using the exact percentages */}
        {checked && (
          <div className="absolute left-[16%] right-[16%] top-[24%] bottom-[28%] flex items-center justify-center pointer-events-none">
            {/* SVG scales to the defined box: width = 100% of container here */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden
            >
              <path
                d="M3.5 12.5L9 18L20.5 6.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
