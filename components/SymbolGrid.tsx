'use client';

import { AacSymbol, Category } from './types';

const categories: Category[] = [
  { id: 'all', name: 'All', emoji: '🌟', color: 'from-gray-400 to-gray-500' },
  { id: 'needs', name: 'Needs', emoji: '💧', color: 'from-blue-400 to-blue-500' },
  { id: 'food', name: 'Food', emoji: '🍎', color: 'from-red-400 to-red-500' },
  { id: 'activities', name: 'Activities', emoji: '⚽', color: 'from-green-400 to-green-500' },
  { id: 'feelings', name: 'Feelings', emoji: '😊', color: 'from-yellow-400 to-yellow-500' },
  { id: 'people', name: 'People', emoji: '👨‍👩‍👧', color: 'from-purple-400 to-purple-500' },
  { id: 'places', name: 'Places', emoji: '🏠', color: 'from-pink-400 to-pink-500' },
  { id: 'time', name: 'Time', emoji: '⏰', color: 'from-orange-400 to-orange-500' },
];

const symbols: AacSymbol[] = [
  // Needs
  { id: '1', text: 'I want', emoji: '👆', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '2', text: 'I need', emoji: '❤️', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '3', text: 'Help', emoji: '🆘', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '4', text: 'Stop', emoji: '🛑', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '5', text: 'Yes', emoji: '✅', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '6', text: 'No', emoji: '❌', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '7', text: 'More', emoji: '➕', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '8', text: 'All done', emoji: '✨', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '9', text: 'Wait', emoji: '⏳', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '10', text: 'Go', emoji: '➡️', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '11', text: 'Bathroom', emoji: '🚽', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: '12', text: 'Sleep', emoji: '😴', category: 'needs', color: 'bg-blue-100 dark:bg-blue-900' },

  // Food
  { id: '13', text: 'Apple', emoji: '🍎', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '14', text: 'Banana', emoji: '🍌', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '15', text: 'Water', emoji: '💧', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '16', text: 'Juice', emoji: '🧃', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '17', text: 'Milk', emoji: '🥛', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '18', text: 'Bread', emoji: '🍞', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '19', text: 'Cookie', emoji: '🍪', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '20', text: 'Pizza', emoji: '🍕', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '21', text: 'Sandwich', emoji: '🥪', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '22', text: 'Ice cream', emoji: '🍦', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '23', text: 'Hungry', emoji: '😋', category: 'food', color: 'bg-red-100 dark:bg-red-900' },
  { id: '24', text: 'Full', emoji: '😌', category: 'food', color: 'bg-red-100 dark:bg-red-900' },

  // Activities
  { id: '25', text: 'Play', emoji: '🎮', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '26', text: 'Read', emoji: '📚', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '27', text: 'Watch', emoji: '📺', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '28', text: 'Draw', emoji: '🎨', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '29', text: 'Music', emoji: '🎵', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '30', text: 'Dance', emoji: '💃', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '31', text: 'Run', emoji: '🏃', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '32', text: 'Swim', emoji: '🏊', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '33', text: 'Outside', emoji: '🌳', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '34', text: 'School', emoji: '🏫', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '35', text: 'Work', emoji: '💼', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },
  { id: '36', text: 'Game', emoji: '🎲', category: 'activities', color: 'bg-green-100 dark:bg-green-900' },

  // Feelings
  { id: '37', text: 'Happy', emoji: '😊', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '38', text: 'Sad', emoji: '😢', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '39', text: 'Angry', emoji: '😠', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '40', text: 'Scared', emoji: '😨', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '41', text: 'Tired', emoji: '😴', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '42', text: 'Sick', emoji: '🤒', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '43', text: 'Excited', emoji: '🤩', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '44', text: 'Love', emoji: '❤️', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '45', text: 'Bored', emoji: '😐', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '46', text: 'Proud', emoji: '😎', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '47', text: 'Surprised', emoji: '😲', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: '48', text: 'Worried', emoji: '😰', category: 'feelings', color: 'bg-yellow-100 dark:bg-yellow-900' },

  // People
  { id: '49', text: 'Mom', emoji: '👩', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '50', text: 'Dad', emoji: '👨', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '51', text: 'Teacher', emoji: '👩‍🏫', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '52', text: 'Friend', emoji: '👫', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '53', text: 'Family', emoji: '👨‍👩‍👧', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '54', text: 'Doctor', emoji: '👨‍⚕️', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '55', text: 'Me', emoji: '👤', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '56', text: 'You', emoji: '👥', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '57', text: 'We', emoji: '👨‍👩‍👧‍👦', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '58', text: 'Hello', emoji: '👋', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '59', text: 'Goodbye', emoji: '👋🏻', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },
  { id: '60', text: 'Thank you', emoji: '🙏', category: 'people', color: 'bg-purple-100 dark:bg-purple-900' },

  // Places
  { id: '61', text: 'Home', emoji: '🏠', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '62', text: 'Park', emoji: '🌳', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '63', text: 'Store', emoji: '🏪', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '64', text: 'Hospital', emoji: '🏥', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '65', text: 'Car', emoji: '🚗', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '66', text: 'Bus', emoji: '🚌', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '67', text: 'Room', emoji: '🚪', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '68', text: 'Kitchen', emoji: '🍳', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '69', text: 'Bedroom', emoji: '🛏️', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '70', text: 'Bathroom', emoji: '🚿', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '71', text: 'Library', emoji: '📚', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },
  { id: '72', text: 'Gym', emoji: '🏋️', category: 'places', color: 'bg-pink-100 dark:bg-pink-900' },

  // Time
  { id: '73', text: 'Now', emoji: '⏰', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '74', text: 'Later', emoji: '🕐', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '75', text: 'Today', emoji: '📅', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '76', text: 'Tomorrow', emoji: '📆', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '77', text: 'Yesterday', emoji: '📋', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '78', text: 'Morning', emoji: '🌅', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '79', text: 'Afternoon', emoji: '☀️', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '80', text: 'Evening', emoji: '🌙', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '81', text: 'Night', emoji: '⭐', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '82', text: 'Weekend', emoji: '📅', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '83', text: 'Soon', emoji: '🚀', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
  { id: '84', text: 'Already', emoji: '✅', category: 'time', color: 'bg-orange-100 dark:bg-orange-900' },
];

interface SymbolGridProps {
  currentCategory: string;
  onCategoryChange: (category: string) => void;
  onSymbolSelect: (symbol: AacSymbol) => void;
}

export default function SymbolGrid({ currentCategory, onCategoryChange, onSymbolSelect }: SymbolGridProps) {
  const filteredSymbols = currentCategory === 'all' 
    ? symbols 
    : symbols.filter(s => s.category === currentCategory);

  return (
    <div className="space-y-4">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              px-4 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-200
              flex items-center gap-2 hover:scale-105 active:scale-95
              bg-gradient-to-r ${category.color}
              ${currentCategory === category.id ? 'ring-4 ring-offset-2 ring-gray-300 dark:ring-gray-600' : ''}
            `}
          >
            <span className="text-xl">{category.emoji}</span>
            <span className="hidden sm:inline">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Symbol Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        {filteredSymbols.map(symbol => (
          <button
            key={symbol.id}
            onClick={() => onSymbolSelect(symbol)}
            className={`
              ${symbol.color} hover:opacity-80 transition-all duration-200
              rounded-2xl p-4 flex flex-col items-center gap-2
              shadow-md hover:shadow-lg hover:scale-105 active:scale-95
              focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-700
              min-h-[120px] sm:min-h-[140px]
            `}
            aria-label={symbol.text}
          >
            <span className="text-4xl sm:text-5xl select-none">
              {symbol.emoji}
            </span>
            <span className="text-sm font-semibold text-gray-800 dark:text-white text-center leading-tight">
              {symbol.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
