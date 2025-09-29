import React from 'react';

const BackgroundGrid = ({ children }) => {
  return (
    // Changed main background to white, removed dark:bg-black
    <div className="relative min-h-screen w-full bg-white flex items-center justify-center">
      {/* Dot background layer - Changed dot color to orange, removed dark mode styling */}
      <div
        className="
          absolute inset-0
          [background-size:20px_20px]
          [background-image:radial-gradient(#fb923c_1px,transparent_1px)] 
          // #fb923c is Tailwind's orange-400, providing a subtle orange dot.
        "
      />

      {/* Radial gradient mask for fade effect - Retained white background, removed dark mode styling */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-white 
          [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]
        "
      />

      {/* Wrapped children content */}
      {/* FIX: Added w-full to ensure this container spans the full width
          of the BackgroundGrid parent, allowing its children to utilize
          100% of that space if they wish. */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};

export default BackgroundGrid;