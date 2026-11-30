import React from 'react';
import ContactUs from './ContactUs';

const PageHeader = ({ 
  title, 
  subtitle, 
  mobileBg = 'bg-blue-100',
  svgFill = '#a2d9ff',
  showContactUs = false 
}) => {
  return (
    <section className="relative z-10">
      <header className={`relative pb-24 sm:pb-16 overflow-hidden ${mobileBg} lg:bg-transparent`}>
        <div className="text-start md:text-left max-w-4xl mx-auto pt-10 relative z-10 px-4">
          <h1 className="text-4xl sm:text-5xl font-semibold text-cyan-700">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 mt-4">
            {subtitle}
          </p>
        </div>

        {/* SVG Wave */}
        <div className="hidden lg:block absolute inset-x-0 bottom-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 255"
            preserveAspectRatio="none"
          >
            <path
              fill={svgFill}
              fillOpacity="1"
              d="M0,192L60,192C120,192,240,192,360,202.7C480,213,600,235,720,245.3C840,256,960,256,1080,245.3C1200,235,1320,213,1380,202.7L1440,192L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            ></path>
          </svg>
        </div>

        {/* Conditional Contact Us Component */}
        {showContactUs && (
          <div className="absolute right-5 z-20">
            <ContactUs />
          </div>
        )}
      </header>
    </section>
  );
};

export default PageHeader;