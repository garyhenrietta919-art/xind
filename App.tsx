import React from 'react';
import type { Feature } from './types';
import Header from './components/Header';
import FeatureTabs from './components/FeatureTabs';
import History from './components/History';
import Heroes from './components/Heroes';
import Gallery from './components/Gallery';
import Chatbot from './components/Chatbot';
import StoryGenerator from './components/StoryGenerator';
import ImageStudio from './components/ImageStudio';
import { APIKeyProvider, useApiKey } from './contexts/APIKeyContext';
import APIKeyManager from './components/APIKeyManager';


const AppContent: React.FC = () => {
  const { apiKey } = useApiKey();
  const [activeFeature, setActiveFeature] = React.useState<Feature>('history');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'history':
        return <History />;
      case 'heroes':
        return <Heroes />;
      case 'gallery':
        return <Gallery />;
      case 'chatbot':
        return <Chatbot />;
      case 'story-generator':
        return <StoryGenerator />;
      case 'image-studio':
        return <ImageStudio />;
      default:
        return <History />;
    }
  };

  if (!apiKey) {
    return <APIKeyManager />;
  }

  return (
    <>
      <Header />
      <FeatureTabs activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
      <main className="flex-grow bg-slate-800/50 backdrop-blur-md rounded-b-lg p-4 md:p-8 shadow-2xl shadow-red-900/20">
        {renderFeature()}
      </main>
    </>
  );
};


const App: React.FC = () => {
  return (
    <APIKeyProvider>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4 selection:bg-red-500/30">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10" 
          style={{backgroundImage: "url('https://images.unsplash.com/photo-1599187620839-015f159d8544?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
        ></div>
        
        <div className="w-full max-w-4xl mx-auto z-10 flex flex-col flex-grow">
          <AppContent />
        </div>

        <footer className="w-full text-center p-4 text-slate-500 z-10 mt-auto">
            <p>“红色甘肃”数字交互产品</p>
        </footer>
      </div>
    </APIKeyProvider>
  );
};

export default App;