import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero = ({ onReady }) => {
  const { t } = useLanguage();
  return (
    <div className="relative h-screen w-full bg-[#002654] flex items-center justify-center overflow-hidden" id="home">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover object-[65%_center] md:object-center"
        src="/WhatsApp Video 2026-05-31 at 7.45.02 PM.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={onReady}
        onError={onReady}
      />
      
   
      
      <div className="relative z-10 h-full w-full px-5 pt-[clamp(9rem,20vh,12rem)] md:h-auto md:px-12 md:pt-0 lg:px-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-center justify-start md:justify-between">
        
        <div className="flex flex-col items-center md:flex-1 md:items-start text-center md:text-left text-white md:mt-0">
           <div className="flex justify-center md:flex-1 md:justify-end md:mt-12 opacity-95 drop-shadow-2xl">
          <img src="/logo.png" alt="Atheer Shipping Logo" className="w-[clamp(140px,48vw,205px)] md:w-[400px] md:max-w-none lg:w-[450px] object-contain brightness-0 invert drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]" fetchpriority="high" />
        </div>
        </div>

       
        
      </div>
    </div>
  );
};

export default Hero;
