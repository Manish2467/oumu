import React from "react";
import { Eyebrow } from "./ui";

/**
 * Dark page banner used on inner pages.
 * `title` is the main line, `accent` is the italic lime line underneath.
 */
const PageHeader = ({ eyebrow, title, accent, subtitle, image, children }) => (
  <section className="relative overflow-hidden bg-forest text-white">
    {image && (
      <>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-forest/80 to-forest" />
      </>
    )}
    <div className="container-x relative pb-16 pt-36 md:pb-24 md:pt-44">
      {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
      <h1 className="reveal text-[clamp(48px,8vw,112px)] font-semibold leading-[0.92] tracking-[-0.05em]">
        {title}
        {accent && (
          <>
            <br />
            <em className="text-lime">{accent}</em>
          </>
        )}
      </h1>
      {subtitle && <p className="reveal mt-8 max-w-xl text-base text-white/70 md:text-lg">{subtitle}</p>}
      {children}
    </div>
  </section>
);

export default PageHeader;
