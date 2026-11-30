import { useNavigate } from "react-router-dom";

const Category = ({ categoryName, products }) => {
  const navigate = useNavigate();

  return (
    <section
      id={categoryName.toLowerCase().replace(/ /g, "-")}
      className="my-10"
    >
      {/* Category Header */}
      <div className="max-w-screen-xl mx-auto px-4 mb-8 flex flex-wrap items-center justify-between">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-50">
          {categoryName}
        </h2>
        <button
          onClick={() => {
            navigate("/contact");
            window.scrollTo(0, 0);
          }}
          className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 flex items-center gap-2 mt-4 sm:mt-0"
        >
          Contact Us
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-screen-xl mx-auto px-4">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl 
              ${index % 2 === 0 ? "bg-gradient-to-br from-purple-50 to-indigo-50" : "bg-gradient-to-br from-pink-50 to-orange-50"}
            `}
            style={{ minHeight: "70px" }} // Ensures a consistent height
          >
            {/* Product Name */}
            <div className="p-4 flex flex-col justify-center h-full">
              <h3 className="text-sm sm:text-md font-semibold text-cyan-700 text-start">
                {product.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
