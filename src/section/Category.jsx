import React from "react";
import { Link } from "react-router-dom";
import { categories, categoriesProducts, categoryBackgrounds } from "../constants";
import { slug } from "../utils/slug";
import { useEnquiryLink } from "../utils/enquiry";


const CategorySection = () => {
  const enquiry = useEnquiryLink();
  return (
  <div className="bg-cream">
    {categories.map((category, i) => {
      const items = categoriesProducts[category.id] || [];
      return (
        <section key={category.id} id={slug(category.title)} className="scroll-mt-24 border-t border-ink/10 py-14 md:py-20">
          <div className="wrap grid gap-8 lg:grid-cols-[360px_1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="mb-5 aspect-[16/10] overflow-hidden rounded-sm bg-[#a9aea5]">
                <img src={categoryBackgrounds[category.id]} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <p className="kicker mb-2">Sector {String(i + 1).padStart(2, "0")} · {items.length} product lines</p>
              <h2 className="mb-5 text-3xl font-display font-extrabold tracking-[-0.05em]">{category.title}</h2>
              <Link to={enquiry({ product: category.title })} className="btn btn-dark px-5" aria-label={`Request a quote for ${category.title}`}>
                Request a quote
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => (
                <li key={p.id} className="panel px-4 py-3.5 text-sm transition hover:border-forest hover:bg-white">
                  {p.name}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    })}
  </div>
  );
};

export default CategorySection;
