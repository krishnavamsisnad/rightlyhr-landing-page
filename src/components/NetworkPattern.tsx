export function NetworkPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.32">
        <path d="M24 340 L110 270 L185 330 L265 245 L350 290 L440 205 L535 255" />
        <path d="M55 210 L110 270 L95 160 L195 190 L265 245 L285 135 L395 165 L440 205" />
        <path d="M185 330 L145 390 M265 245 L245 360 M350 290 L385 375 M440 205 L520 120" />
        <path d="M10 120 L95 160 L165 85 L285 135 L365 55 L465 95 L575 45" />
        <path d="M195 190 L165 85 M395 165 L365 55 M465 95 L520 120 L585 180" />
      </g>
      <g fill="currentColor" fillOpacity="0.45">
        <circle cx="24" cy="340" r="3" />
        <circle cx="110" cy="270" r="3.5" />
        <circle cx="185" cy="330" r="3" />
        <circle cx="265" cy="245" r="3.5" />
        <circle cx="350" cy="290" r="3" />
        <circle cx="440" cy="205" r="3.5" />
        <circle cx="535" cy="255" r="3" />
        <circle cx="55" cy="210" r="2.5" />
        <circle cx="95" cy="160" r="3" />
        <circle cx="195" cy="190" r="2.5" />
        <circle cx="285" cy="135" r="3" />
        <circle cx="395" cy="165" r="2.5" />
        <circle cx="165" cy="85" r="3" />
        <circle cx="365" cy="55" r="2.5" />
        <circle cx="465" cy="95" r="3" />
        <circle cx="520" cy="120" r="3" />
      </g>
    </svg>
  );
}
