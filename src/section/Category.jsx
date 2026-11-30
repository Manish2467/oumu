import React from "react";
import Category from "../components/CategoryComponent";
import { categories, categoriesProducts, categoryBackgrounds } from "../constants";

const CategorySection = () => {
  return (
    <div className="mt-none bg-gray-900"> {/* Pure black background */}
      {categories.map((category, index) => {
        const bgImage = categoryBackgrounds[category.id];
        const isLast = index === categories.length - 1;

        return (
          <section
            key={category.id}
            id={category.title.toLowerCase().replace(/ /g, "-")}
            className="relative w-full bg-cover bg-center py-12 md:py-14 lg:py-16 xl:py-20"
          >
            {/* Background Image with Lower Opacity */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                opacity: 0.4,
              }}
            ></div>

            {/* Strong Dark Overlay for High Contrast */}
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}></div>

            {/* Category Content */}
            <div className="relative mx-auto max-w-screen-xl px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
              <Category categoryName={category.title} products={categoriesProducts[category.id] || []} />
            </div>

            {/* Subtle Separator for Smooth Transition */}
            {!isLast && (
              <div className="absolute bottom-0 left-0 w-full h-6 sm:h-8 bg-gradient-to-b from-transparent to-gray-900"></div>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default CategorySection;
