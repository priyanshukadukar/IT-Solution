
import React from 'react';

const Hero3D: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-100/30 rounded-full blur-[120px]" />
      
      {/* Centered Image Container */}
      <div className="relative z-10 w-full max-w-[600px] flex items-center justify-center p-4">
        <div className="relative hover:scale-[1.03] transition-transform duration-1000 ease-out">
          {/* Using a high-quality 3D tech illustration that matches the user's provided image (Laptop, Phone, Dashboard Card) */}
          <img 
            src="image/Design Website Sticker by Bluepark.gif" 
            alt="IT Solutions 3D Illustration" 
            className="w-full h-auto drop-shadow-[0_40px_60px_rgba(79,70,229,0.15)] filter brightness-105"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero3D;
