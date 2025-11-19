import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { Editor } from './components/Editor';
import { generateIsometricMap, editImageWithPrompt } from './services/geminiService';
import { AppState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (base64: string) => {
    setOriginalImage(base64);
    setCurrentImage(base64); // Briefly show original? Or go straight to processing? 
    // Let's show a loading state while we do the first pass transformation
    setState(AppState.PROCESSING);
    setErrorMsg(null);

    try {
      const generatedBase64 = await generateIsometricMap(base64);
      setCurrentImage(generatedBase64);
      setState(AppState.EDITING);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to generate the Theme Park map. The AI might be overloaded.");
      setState(AppState.ERROR);
    }
  }, []);

  const handleEdit = useCallback(async (prompt: string) => {
    if (!currentImage) return;
    
    setState(AppState.PROCESSING);
    setErrorMsg(null);

    try {
      const editedBase64 = await editImageWithPrompt(currentImage, prompt);
      setCurrentImage(editedBase64);
      setState(AppState.EDITING);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to edit the image. Please try a different prompt.");
      setState(AppState.EDITING); // Go back to editing state even on error so user can retry
    }
  }, [currentImage]);

  const handleReset = () => {
    setCurrentImage(null);
    setOriginalImage(null);
    setState(AppState.IDLE);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-20">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4">
        {state === AppState.ERROR && (
           <div className="mb-8 bg-red-100 border-4 border-red-500 p-6 shadow-[8px_8px_0px_0px_rgba(239,68,68,1)]">
              <h2 className="text-3xl font-bold text-red-600 mb-2">SYSTEM ERROR</h2>
              <p className="text-xl">{errorMsg}</p>
              <button 
                onClick={() => setState(AppState.IDLE)}
                className="mt-4 text-red-600 font-bold hover:underline"
              >
                TRY AGAIN &rarr;
              </button>
           </div>
        )}

        {state === AppState.IDLE && (
          <div className="flex flex-col items-center gap-12 mt-12">
            <div className="text-center space-y-4 max-w-2xl">
              <h2 className="text-4xl font-bold bg-white inline-block px-4 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
                CREATE YOUR PARK
              </h2>
              <p className="text-2xl leading-relaxed">
                Upload any real-world map and watch AI transform it into a retro 90s simulation game world. Then, use your voice (text) to build!
              </p>
            </div>
            <div className="w-full max-w-xl">
              <ImageUploader onImageSelected={handleImageUpload} />
            </div>
          </div>
        )}

        {(state === AppState.PROCESSING && !currentImage && !originalImage) && (
           // Initial upload processing
           <div className="flex flex-col items-center justify-center h-64">
              <div className="text-4xl animate-bounce mb-4">🎢</div>
              <p className="text-2xl font-bold">INITIALIZING PARK ENGINE...</p>
           </div>
        )}

        {(state === AppState.EDITING || (state === AppState.PROCESSING && currentImage)) && currentImage && (
          <Editor 
            imageBase64={currentImage} 
            onEdit={handleEdit} 
            onReset={handleReset}
            isProcessing={state === AppState.PROCESSING}
          />
        )}
      </main>
    </div>
  );
};

export default App;