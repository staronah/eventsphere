
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(onComplete, 500); // Wait for fade out animation
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[200] bg-indigo-600 flex flex-col items-center justify-center transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative">
        <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-indigo-600 font-black text-5xl shadow-2xl animate-pulse">
          E
        </div>
        <div className="absolute -inset-4 bg-white/20 rounded-3xl animate-ping opacity-20"></div>
      </div>
      <div className="mt-8 text-center text-white">
        <h1 className="text-3xl font-black tracking-tighter mb-2">EventSphere</h1>
        <p className="text-indigo-100 font-medium tracking-wide">Find your perfect space</p>
      </div>
      <div className="absolute bottom-12">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;