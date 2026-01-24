'use client';

import { AacSymbol } from './types';

interface MessageBuilderProps {
  selectedSymbols: AacSymbol[];
  onRemoveSymbol: (index: number) => void;
  onClear: () => void;
  onSpeak: () => void;
}

export default function MessageBuilder({
  selectedSymbols,
  onRemoveSymbol,
  onClear,
  onSpeak
}: MessageBuilderProps) {
  const messageText = selectedSymbols.map(s => s.text).join(' ');

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">💬</span>
        My Message
      </h2>

      {/* Selected Symbols Display */}
      <div className="min-h-[120px] bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4 mb-4">
        {selectedSymbols.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-300 flex items-center justify-center h-full min-h-[80px]">
            Tap symbols to build your message
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedSymbols.map((symbol, index) => (
              <div
                key={`${symbol.id}-${index}`}
                className={`
                  ${symbol.color} rounded-xl px-3 py-2
                  flex items-center gap-2 shadow-md
                  animation-enter
                `}
              >
                <span className="text-2xl">{symbol.emoji}</span>
                <span className="text-sm font-semibold text-gray-800 dark:text-white">
                  {symbol.text}
                </span>
                <button
                  onClick={() => onRemoveSymbol(index)}
                  className="ml-1 text-red-500 hover:text-red-700 font-bold text-lg px-1"
                  aria-label={`Remove ${symbol.text}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Text Display */}
      {selectedSymbols.length > 0 && (
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <p className="text-lg text-gray-700 dark:text-gray-200 font-medium text-center">
            {messageText}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={onSpeak}
          disabled={selectedSymbols.length === 0}
          className={`
            flex-1 min-w-[120px] px-6 py-4 rounded-xl font-bold text-white text-lg
            bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600
            shadow-lg hover:shadow-xl transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:scale-105 active:scale-95
            flex items-center justify-center gap-2
          `}
        >
          <span className="text-2xl">🔊</span>
          Speak
        </button>

        <button
          onClick={onClear}
          disabled={selectedSymbols.length === 0}
          className={`
            px-6 py-4 rounded-xl font-bold text-white text-lg
            bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600
            shadow-lg hover:shadow-xl transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:scale-105 active:scale-95
            flex items-center justify-center gap-2
          `}
        >
          <span className="text-2xl">🗑️</span>
          Clear
        </button>
      </div>
    </div>
  );
}
