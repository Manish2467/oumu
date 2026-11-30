import React from "react";

/**
 * Dark banner for inner pages, matching the home hero: Manrope display title
 * with a lime Georgia-italic accent line, sitting under the transparent header.
 */
const PageHeader = ({ eyebrow, title, accent, subtitle, image, children }) => (
  <section className="relative overflow-hidden bg-forest text-white">
    {image && (
      <>
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.63]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#081810dd_0%,#08181070_72%),linear-gradient(0deg,#081810b8,transparent_60%)]" />
      </>
    )}
    <div className="wrap relative pb-16 pt-40 md:pb-24 md:pt-48">
      {eyebrow && <span className="micro mb-6 block text-lime">{eyebrow}</span>}
      <h1 className="display reveal m-0 text-[clamp(56px,9vw,140px)]">
        {title}
        {accent && (
          <span className="block font-serif font-normal italic tracking-[-0.09em] text-lime">{accent}</span>
        )}
      </h1>
      {subtitle && <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-[#f3f4ed]">{subtitle}</p>}
      {children}
    </div>
  </section>
);

export default PageHeader;
