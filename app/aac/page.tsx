'use client';

import { useState } from 'react';
import { AacSymbol } from '@/components/types';
import SymbolGrid from '@/components/SymbolGrid';
import MessageBuilder from '@/components/MessageBuilder';
import Header from '@/components/Header';

export default function AACPage() {
  const [selectedSymbols, setSelectedSymbols] = useState<AacSymbol[]>([]);
  const [currentCategory, setCurrentCategory] = useState('all');

  const handleSymbolSelect = (symbol: AacSymbol) => {
    setSelectedSymbols([...selectedSymbols, symbol]);
  };

  const handleSymbolRemove = (index: number) => {
    const newSelected = selectedSymbols.filter((_, i) => i !== index);
    setSelectedSymbols(newSelected);
  };

  const handleClearMessage = () => {
    setSelectedSymbols([]);
  };

  const handleSpeak = () => {
    if (selectedSymbols.length === 0) return;
    
    const message = selectedSymbols
      .map(s => s.text)
      .join(' ');
    
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1.0;
    utterance.volume = 1.0;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="space-y-6">
          {/* Message Builder Section */}
          <MessageBuilder
            selectedSymbols={selectedSymbols}
            onRemoveSymbol={handleSymbolRemove}
            onClear={handleClearMessage}
            onSpeak={handleSpeak}
          />

          {/* Symbol Grid Section */}
          <SymbolGrid
            currentCategory={currentCategory}
            onCategoryChange={setCurrentCategory}
            onSymbolSelect={handleSymbolSelect}
          />
        </div>
      </main>
    </div>
  );
}
