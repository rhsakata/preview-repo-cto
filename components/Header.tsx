'use client';

import { useState } from 'react';
import { User } from './types';

export default function Header() {
  const [showSettings, setShowSettings] = useState(false);
  
  const currentUser: User = {
    id: '1',
    name: 'Alex',
    avatar: '👦'
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl px-6 py-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-3xl shadow-md">
            💬
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              AAC Communicator
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Welcome, {currentUser.name}!
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 px-4 py-2 rounded-full">
            <span className="text-2xl">{currentUser.avatar}</span>
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              {currentUser.name}
            </span>
          </div>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl flex items-center justify-center text-xl shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="Settings"
          >
            ⚙️
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="mt-6 p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Settings
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Speech Speed
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                defaultValue="1"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Volume
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                defaultValue="1"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                High Contrast Mode
              </label>
              <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                Enable
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Symbol Size
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-600 dark:border-gray-500 dark:text-white">
                <option value="small">Small</option>
                <option value="medium" selected>Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
