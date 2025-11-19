import React, { useState } from 'react';
import { RetroButton } from './RetroButton';

interface EditorProps {
  imageBase64: string;
  onEdit: (prompt: string) => void;
  onReset: () => void;
  isProcessing: boolean;
}

export const Editor: React.FC<EditorProps> = ({ imageBase64, onEdit, onReset, isProcessing }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onEdit(prompt);
      setPrompt('');
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${imageBase64}`;
    link.download = `theme-park-map-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Image Display */}
      <div className="flex-1 w-full bg-black p-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="relative aspect-video bg-gray-800 w-full overflow-hidden flex items-center justify-center">
             <img 
                src={`data:image/png;base64,${imageBase64}`} 
                alt="Generated Map" 
                className="w-full h-full object-contain"
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-bounce">
                        <p className="text-2xl font-bold">CONSTRUCTING...</p>
                    </div>
                </div>
              )}
        </div>
      </div>

      {/* Controls */}
      <div className="w-full md:w-96 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-6">
        <div>
          <h3 className="text-2xl font-bold mb-2 bg-yellow-300 inline-block px-2 border-2 border-black">TOOLS</h3>
          <p className="text-lg mb-4">Modify your world with AI commands.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='E.g., "Add a giant roller coaster", "Make it night time", "Add a retro filter"'
              className="w-full h-32 p-4 text-xl border-4 border-black resize-none focus:outline-none focus:bg-green-50 font-sans"
              disabled={isProcessing}
            />
            <RetroButton type="submit" disabled={!prompt.trim() || isProcessing}>
              BUILD IT! 🔨
            </RetroButton>
          </form>
        </div>

        <div className="border-t-4 border-black pt-6 flex flex-col gap-4">
           <h3 className="text-2xl font-bold mb-2 bg-blue-300 inline-block px-2 border-2 border-black">ACTIONS</h3>
           <RetroButton variant="secondary" onClick={handleDownload} disabled={isProcessing}>
              SAVE TO DISK 💾
           </RetroButton>
           <RetroButton variant="danger" onClick={onReset} disabled={isProcessing}>
              START OVER ❌
           </RetroButton>
        </div>
      </div>
    </div>
  );
};