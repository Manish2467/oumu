import React from "react";
import { items } from "../constants";
import { Eyebrow } from "../components/ui";

const WhyChooseUs = ({ number = "02" }) => (
  <section className="section-y bg-cream">
    <div className="wrap">
      <Eyebrow>{number} / Why Yiwu, why OUMU</Eyebrow>
      <h2 className="reveal h-display mb-14 max-w-3xl">
        Why businesses <em>choose us.</em>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div key={item.title} className="panel reveal group flex min-h-[240px] flex-col justify-between p-6 transition duration-500 ease-out hover:-translate-y-1.5 hover:bg-forest hover:text-white">
            <span className="text-[11px] uppercase tracking-[0.14em] text-moss group-hover:text-lime">0{i + 1}</span>
            <div>
              <h3 className="mb-2 text-xl font-display font-extrabold tracking-[-0.05em]">{item.title}</h3>
              <p className="text-sm text-moss group-hover:text-white/65">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
