import React from "react";

// Small inline SVG flags (emoji flags don't render on Windows).
const star = (cx, cy, r, rot = 0) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 - 90 + rot) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.382 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
};

const FLAGS = {
  cn: (
    <>
      <rect width="30" height="20" fill="#DE2910" />
      <polygon points={star(5, 5, 3)} fill="#FFDE00" />
      <polygon points={star(10, 2, 1, 23)} fill="#FFDE00" />
      <polygon points={star(12, 4, 1, 45)} fill="#FFDE00" />
      <polygon points={star(12, 7, 1, 70)} fill="#FFDE00" />
      <polygon points={star(10, 9, 1, 20)} fill="#FFDE00" />
    </>
  ),
  de: (
    <>
      <rect width="30" height="20" fill="#FFCE00" />
      <rect width="30" height="13.33" fill="#DD0000" />
      <rect width="30" height="6.67" fill="#000" />
    </>
  ),
  us: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} y={i * (40 / 13)} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {Array.from({ length: 4 }).flatMap((_, r) =>
        Array.from({ length: 5 }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={1.3 + c * 2.35} cy={1.4 + r * 2.5} r="0.45" fill="#fff" />
        ))
      )}
    </>
  ),
};

const Flag = ({ code, className = "" }) => (
  <svg
    viewBox="0 0 30 20"
    aria-hidden="true"
    className={`inline-block h-[0.8em] w-[1.2em] flex-none rounded-[2px] align-[-0.05em] shadow-[0_0_0_1px_rgba(0,0,0,0.15)] ${className}`}
  >
    {FLAGS[code]}
  </svg>
);

/** Phone number link with its country flag; the country name is available on hover and to screen readers. */
export const PhoneLink = ({ phone, className = "" }) => (
  <a
    href={`tel:${phone.tel}`}
    title={`${phone.label}: ${phone.display}`}
    aria-label={`${phone.label}: ${phone.display}`}
    className={`inline-flex items-center gap-2 ${className}`}
  >
    <Flag code={phone.flag} />
    <span>{phone.display}</span>
  </a>
);

export default Flag;
