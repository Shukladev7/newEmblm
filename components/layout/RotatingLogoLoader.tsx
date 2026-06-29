"use client";

import React, { useState, useEffect } from "react";

interface RotatingLogoLoaderProps {
  children: React.ReactNode;
}

const RotatingLogoLoader: React.FC<RotatingLogoLoaderProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      // Add a minimum delay before hiding loader
      setTimeout(() => setLoading(false), 1000);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-[9999]">
          <div className="flex flex-col items-center space-y-6">
            {/* Rotating spiral */}
            <div className="w-40 h-40 relative">
              <img
                src="https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491800/logo1_ujxwev.png"
                alt="Rotating Spiral"
                className="absolute inset-0 w-full h-full object-contain animate-spin-slow"
              />
            </div>

            {/* Text logo */}
            <img
              src="https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491800/logo2_ipxtke.png"
              alt="The Emblm"
              className="w-60 h-auto object-contain"
            />
          </div>
        </div>
      )}
      {children}
    </>
  );
};

export default RotatingLogoLoader;
