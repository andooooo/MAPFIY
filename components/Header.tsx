import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 border-b-4 border-black p-6 shadow-[0px_4px_0px_0px_rgba(0,0,0,0.2)] mb-8">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-400 border-4 border-black flex items-center justify-center text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            🎢
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] tracking-wider">
            THEME PARK MAPIFY
          </h1>
        </div>
        <div className="hidden md:block text-white text-xl">
          <span className="bg-black px-3 py-1 mr-2">VER 1.0</span>
          <span>READY</span>
        </div>
      </div>
    </header>
  );
};