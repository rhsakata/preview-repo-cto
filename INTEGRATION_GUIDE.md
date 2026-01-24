# Symbol Integration Guide for AAC Communicator

## Quick Start Implementation

This guide provides step-by-step instructions to integrate free AAC symbols into the AAC Communicator app.

---

## Step 1: Download Symbols

### Option A: Mulberry Symbols (Recommended)

1. **Visit**: https://www.mulberrysymbols.org/
2. **Download**: Complete symbol set
3. **License**: CC BY-SA 4.0 (free for commercial use with attribution)
4. **Format**: PNG and SVG available

```bash
# Create symbol directory
mkdir -p public/symbols/mulberry

# Download and extract symbols to:
# public/symbols/mulberry/
```

### Option B: OpenSymbols (Supplementary)

1. **Visit**: https://www.opensymbols.org/
2. **Search** for specific symbols needed
3. **Filter** by license (select CC BY or CC0)
4. **Download** symbols individually or in batches

```bash
# Create OpenSymbols directory
mkdir -p public/symbols/opensymbols

# Download filtered symbols to:
# public/symbols/opensymbols/
```

---

## Step 2: Update Type Definitions

Update `components/types.ts` to support image symbols:

```typescript
// components/types.ts
export interface AacSymbol {
  id: string;
  text: string;
  emoji?: string; // Optional: fallback emoji
  image?: string; // Path to symbol image
  category: string;
  color: string;
  license?: string; // Track license for compliance
  attribution?: string; // Track attribution requirements
  source?: 'mulberry' | 'opensymbols' | 'libre' | 'emoji'; // Symbol source
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}
```

---

## Step 3: Create Symbol Database

Create `components/symbolDatabase.ts` with real symbols:

```typescript
// components/symbolDatabase.ts
import { AacSymbol } from './types';

// Core AAC symbols using Mulberry Symbols
export const symbolLibrary: AacSymbol[] = [
  // ===========================================
  // NEEDS CATEGORY
  // ===========================================
  {
    id: 'mulberry_want',
    text: 'I want',
    emoji: '👆',
    image: '/symbols/mulberry/want.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_need',
    text: 'I need',
    emoji: '❤️',
    image: '/symbols/mulberry/need.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_help',
    text: 'Help',
    emoji: '🆘',
    image: '/symbols/mulberry/help.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_stop',
    text: 'Stop',
    emoji: '🛑',
    image: '/symbols/mulberry/stop.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_yes',
    text: 'Yes',
    emoji: '✅',
    image: '/symbols/mulberry/yes.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_no',
    text: 'No',
    emoji: '❌',
    image: '/symbols/mulberry/no.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_more',
    text: 'More',
    emoji: '➕',
    image: '/symbols/mulberry/more.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_all_done',
    text: 'All done',
    emoji: '✨',
    image: '/symbols/mulberry/all_done.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_wait',
    text: 'Wait',
    emoji: '⏳',
    image: '/symbols/mulberry/wait.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_go',
    text: 'Go',
    emoji: '➡️',
    image: '/symbols/mulberry/go.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bathroom',
    text: 'Bathroom',
    emoji: '🚽',
    image: '/symbols/mulberry/bathroom.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_sleep',
    text: 'Sleep',
    emoji: '😴',
    image: '/symbols/mulberry/sleep.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // FOOD CATEGORY
  // ===========================================
  {
    id: 'mulberry_apple',
    text: 'Apple',
    emoji: '🍎',
    image: '/symbols/mulberry/apple.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_banana',
    text: 'Banana',
    emoji: '🍌',
    image: '/symbols/mulberry/banana.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_water',
    text: 'Water',
    emoji: '💧',
    image: '/symbols/mulberry/water.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_juice',
    text: 'Juice',
    emoji: '🧃',
    image: '/symbols/mulberry/juice.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_milk',
    text: 'Milk',
    emoji: '🥛',
    image: '/symbols/mulberry/milk.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bread',
    text: 'Bread',
    emoji: '🍞',
    image: '/symbols/mulberry/bread.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_cookie',
    text: 'Cookie',
    emoji: '🍪',
    image: '/symbols/mulberry/cookie.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_pizza',
    text: 'Pizza',
    emoji: '🍕',
    image: '/symbols/mulberry/pizza.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_sandwich',
    text: 'Sandwich',
    emoji: '🥪',
    image: '/symbols/mulberry/sandwich.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_ice_cream',
    text: 'Ice cream',
    emoji: '🍦',
    image: '/symbols/mulberry/ice_cream.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_hungry',
    text: 'Hungry',
    emoji: '😋',
    image: '/symbols/mulberry/hungry.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_full',
    text: 'Full',
    emoji: '😌',
    image: '/symbols/mulberry/full.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // ACTIVITIES CATEGORY
  // ===========================================
  {
    id: 'mulberry_play',
    text: 'Play',
    emoji: '🎮',
    image: '/symbols/mulberry/play.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_read',
    text: 'Read',
    emoji: '📚',
    image: '/symbols/mulberry/read.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_watch',
    text: 'Watch',
    emoji: '📺',
    image: '/symbols/mulberry/watch.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_draw',
    text: 'Draw',
    emoji: '🎨',
    image: '/symbols/mulberry/draw.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_music',
    text: 'Music',
    emoji: '🎵',
    image: '/symbols/mulberry/music.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_dance',
    text: 'Dance',
    emoji: '💃',
    image: '/symbols/mulberry/dance.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_run',
    text: 'Run',
    emoji: '🏃',
    image: '/symbols/mulberry/run.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_swim',
    text: 'Swim',
    emoji: '🏊',
    image: '/symbols/mulberry/swim.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_outside',
    text: 'Outside',
    emoji: '🌳',
    image: '/symbols/mulberry/outside.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_school',
    text: 'School',
    emoji: '🏫',
    image: '/symbols/mulberry/school.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_work',
    text: 'Work',
    emoji: '💼',
    image: '/symbols/mulberry/work.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_game',
    text: 'Game',
    emoji: '🎲',
    image: '/symbols/mulberry/game.png',
    category: 'activities',
    color: 'bg-green-100 dark:bg-green-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // FEELINGS CATEGORY
  // ===========================================
  {
    id: 'mulberry_happy',
    text: 'Happy',
    emoji: '😊',
    image: '/symbols/mulberry/happy.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_sad',
    text: 'Sad',
    emoji: '😢',
    image: '/symbols/mulberry/sad.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_angry',
    text: 'Angry',
    emoji: '😠',
    image: '/symbols/mulberry/angry.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_scared',
    text: 'Scared',
    emoji: '😨',
    image: '/symbols/mulberry/scared.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_tired',
    text: 'Tired',
    emoji: '😴',
    image: '/symbols/mulberry/tired.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_sick',
    text: 'Sick',
    emoji: '🤒',
    image: '/symbols/mulberry/sick.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_excited',
    text: 'Excited',
    emoji: '🤩',
    image: '/symbols/mulberry/excited.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_love',
    text: 'Love',
    emoji: '❤️',
    image: '/symbols/mulberry/love.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bored',
    text: 'Bored',
    emoji: '😐',
    image: '/symbols/mulberry/bored.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_proud',
    text: 'Proud',
    emoji: '😎',
    image: '/symbols/mulberry/proud.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_surprised',
    text: 'Surprised',
    emoji: '😲',
    image: '/symbols/mulberry/surprised.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_worried',
    text: 'Worried',
    emoji: '😰',
    image: '/symbols/mulberry/worried.png',
    category: 'feelings',
    color: 'bg-yellow-100 dark:bg-yellow-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // PEOPLE CATEGORY
  // ===========================================
  {
    id: 'mulberry_mom',
    text: 'Mom',
    emoji: '👩',
    image: '/symbols/mulberry/mom.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_dad',
    text: 'Dad',
    emoji: '👨',
    image: '/symbols/mulberry/dad.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_teacher',
    text: 'Teacher',
    emoji: '👩‍🏫',
    image: '/symbols/mulberry/teacher.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_friend',
    text: 'Friend',
    emoji: '👫',
    image: '/symbols/mulberry/friend.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_family',
    text: 'Family',
    emoji: '👨‍👩‍👧',
    image: '/symbols/mulberry/family.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_doctor',
    text: 'Doctor',
    emoji: '👨‍⚕️',
    image: '/symbols/mulberry/doctor.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_me',
    text: 'Me',
    emoji: '👤',
    image: '/symbols/mulberry/me.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_you',
    text: 'You',
    emoji: '👥',
    image: '/symbols/mulberry/you.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_we',
    text: 'We',
    emoji: '👨‍👩‍👧‍👦',
    image: '/symbols/mulberry/we.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_hello',
    text: 'Hello',
    emoji: '👋',
    image: '/symbols/mulberry/hello.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_goodbye',
    text: 'Goodbye',
    emoji: '👋🏻',
    image: '/symbols/mulberry/goodbye.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_thank_you',
    text: 'Thank you',
    emoji: '🙏',
    image: '/symbols/mulberry/thank_you.png',
    category: 'people',
    color: 'bg-purple-100 dark:bg-purple-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // PLACES CATEGORY
  // ===========================================
  {
    id: 'mulberry_home',
    text: 'Home',
    emoji: '🏠',
    image: '/symbols/mulberry/home.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_park',
    text: 'Park',
    emoji: '🌳',
    image: '/symbols/mulberry/park.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_store',
    text: 'Store',
    emoji: '🏪',
    image: '/symbols/mulberry/store.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_hospital',
    text: 'Hospital',
    emoji: '🏥',
    image: '/symbols/mulberry/hospital.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_car',
    text: 'Car',
    emoji: '🚗',
    image: '/symbols/mulberry/car.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bus',
    text: 'Bus',
    emoji: '🚌',
    image: '/symbols/mulberry/bus.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_room',
    text: 'Room',
    emoji: '🚪',
    image: '/symbols/mulberry/room.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_kitchen',
    text: 'Kitchen',
    emoji: '🍳',
    image: '/symbols/mulberry/kitchen.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bedroom',
    text: 'Bedroom',
    emoji: '🛏️',
    image: '/symbols/mulberry/bedroom.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_bathroom',
    text: 'Bathroom',
    emoji: '🚿',
    image: '/symbols/mulberry/bathroom.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_library',
    text: 'Library',
    emoji: '📚',
    image: '/symbols/mulberry/library.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_gym',
    text: 'Gym',
    emoji: '🏋️',
    image: '/symbols/mulberry/gym.png',
    category: 'places',
    color: 'bg-pink-100 dark:bg-pink-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },

  // ===========================================
  // TIME CATEGORY
  // ===========================================
  {
    id: 'mulberry_now',
    text: 'Now',
    emoji: '⏰',
    image: '/symbols/mulberry/now.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_later',
    text: 'Later',
    emoji: '🕐',
    image: '/symbols/mulberry/later.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_today',
    text: 'Today',
    emoji: '📅',
    image: '/symbols/mulberry/today.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_tomorrow',
    text: 'Tomorrow',
    emoji: '📆',
    image: '/symbols/mulberry/tomorrow.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_yesterday',
    text: 'Yesterday',
    emoji: '📋',
    image: '/symbols/mulberry/yesterday.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_morning',
    text: 'Morning',
    emoji: '🌅',
    image: '/symbols/mulberry/morning.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_afternoon',
    text: 'Afternoon',
    emoji: '☀️',
    image: '/symbols/mulberry/afternoon.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_evening',
    text: 'Evening',
    emoji: '🌙',
    image: '/symbols/mulberry/evening.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_night',
    text: 'Night',
    emoji: '⭐',
    image: '/symbols/mulberry/night.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_weekend',
    text: 'Weekend',
    emoji: '📅',
    image: '/symbols/mulberry/weekend.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_soon',
    text: 'Soon',
    emoji: '🚀',
    image: '/symbols/mulberry/soon.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
  {
    id: 'mulberry_already',
    text: 'Already',
    emoji: '✅',
    image: '/symbols/mulberry/already.png',
    category: 'time',
    color: 'bg-orange-100 dark:bg-orange-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols',
    source: 'mulberry'
  },
];

// Export categories for use in components
export const categories = [
  { id: 'all', name: 'All', emoji: '🌟', color: 'from-gray-400 to-gray-500' },
  { id: 'needs', name: 'Needs', emoji: '💧', color: 'from-blue-400 to-blue-500' },
  { id: 'food', name: 'Food', emoji: '🍎', color: 'from-red-400 to-red-500' },
  { id: 'activities', name: 'Activities', emoji: '⚽', color: 'from-green-400 to-green-500' },
  { id: 'feelings', name: 'Feelings', emoji: '😊', color: 'from-yellow-400 to-yellow-500' },
  { id: 'people', name: 'People', emoji: '👨‍👩‍👧', color: 'from-purple-400 to-purple-500' },
  { id: 'places', name: 'Places', emoji: '🏠', color: 'from-pink-400 to-pink-500' },
  { id: 'time', name: 'Time', emoji: '⏰', color: 'from-orange-400 to-orange-500' },
];
```

---

## Step 4: Update SymbolGrid Component

Update `components/SymbolGrid.tsx` to support images:

```typescript
// components/SymbolGrid.tsx
'use client';

import Image from 'next/image';
import { AacSymbol, Category } from './types';

// Import from database instead of hardcoded
import { symbolLibrary, categories } from './symbolDatabase';

interface SymbolGridProps {
  currentCategory: string;
  onCategoryChange: (category: string) => void;
  onSymbolSelect: (symbol: AacSymbol) => void;
}

export default function SymbolGrid({ currentCategory, onCategoryChange, onSymbolSelect }: SymbolGridProps) {
  const filteredSymbols = currentCategory === 'all' 
    ? symbolLibrary 
    : symbolLibrary.filter(s => s.category === currentCategory);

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
            aria-label={`Show ${category.name} symbols`}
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
            {symbol.image ? (
              <Image
                src={symbol.image}
                alt={symbol.text}
                width={80}
                height={80}
                className="object-contain mb-1"
                priority
              />
            ) : (
              <span className="text-4xl sm:text-5xl select-none">
                {symbol.emoji}
              </span>
            )}
            <span className="text-sm font-semibold text-gray-800 dark:text-white text-center leading-tight">
              {symbol.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
```

---

## Step 5: Add Attribution Footer

Create `components/Footer.tsx`:

```typescript
// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="mt-8 py-6 text-center">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Symbol Attribution
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
          Symbols provided by Mulberry Symbols under CC BY-SA 4.0 license
        </p>
        <div className="flex justify-center gap-4 text-xs">
          <a 
            href="https://www.mulberrysymbols.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Mulberry Symbols
          </a>
          <span className="text-gray-400">|</span>
          <a 
            href="https://creativecommons.org/licenses/by-sa/4.0/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            CC BY-SA 4.0 License
          </a>
        </div>
      </div>
    </footer>
  );
}
```

Update `app/aac/page.tsx` to include footer:

```typescript
// app/aac/page.tsx
'use client';

import { useState } from 'react';
import { AacSymbol } from '@/components/types';
import SymbolGrid from '@/components/SymbolGrid';
import MessageBuilder from '@/components/MessageBuilder';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
      
      <Footer />
    </div>
  );
}
```

---

## Step 6: Configure Next.js for Images

Update `next.config.ts`:

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
  },
};

export default nextConfig;
```

---

## Step 7: Download Symbols (Manual Steps)

Since we can't automate the download, here's what you need to do:

1. **Visit**: https://www.mulberrysymbols.org/
2. **Download**: The complete symbol set
3. **Extract** to: `public/symbols/mulberry/`

Directory structure should look like:
```
public/
└── symbols/
    └── mulberry/
        ├── want.png
        ├── need.png
        ├── help.png
        ├── apple.png
        ├── banana.png
        └── ... (84+ symbols)
```

4. **Verify** all symbols match the paths in `symbolDatabase.ts`

---

## Step 8: Optimize Images (Optional but Recommended)

Using a tool like Squoosh or TinyPNG:

```bash
# Using Squoosh CLI
# npm install -g @squoosh/cli
# squoosh-cli --input public/symbols/mulberry/*.png --output public/symbols/mulberry/optimized/
```

Or use a script to batch optimize:

```typescript
// scripts/optimize-symbols.ts
import { exec } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const symbolsDir = path.join(process.cwd(), 'public', 'symbols', 'mulberry');
const files = fs.readdirSync(symbolsDir);

files.forEach(file => {
  if (file.endsWith('.png')) {
    const inputPath = path.join(symbolsDir, file);
    const outputPath = path.join(symbolsDir, `opt_${file}`);
    
    exec(
      `squoosh-cli ${inputPath} --output ${outputPath} --webp`,
      (error) => {
        if (error) {
          console.error(`Error optimizing ${file}:`, error);
          return;
        }
        console.log(`Optimized ${file}`);
      }
    );
  }
});
```

---

## Step 9: Test

1. **Start development server**:
```bash
npm run dev
```

2. **Test**:
   - Navigate to `/aac`
   - Check that symbols display correctly
   - Verify images load without errors
   - Test symbol selection and message building
   - Verify footer attribution displays correctly

3. **Check console** for:
   - Missing images (404 errors)
   - Loading errors
   - TypeScript errors

---

## Quick Alternative: Keep Using Emojis

If downloading symbols is not immediately possible, the app can continue to use emojis as a fallback. The current implementation already supports this:

```typescript
{
  id: 'emoji_apple',
  text: 'Apple',
  emoji: '🍎',
  // image: undefined - will use emoji
  category: 'food',
  color: 'bg-red-100 dark:bg-red-900',
  source: 'emoji'
}
```

---

## Summary

### What You Have:
✅ Research on 6 free symbol libraries
✅ License analysis and recommendations
✅ Complete integration guide with code examples
✅ 84 symbol definitions ready to use
✅ Updated components to support images
✅ Attribution footer component

### What You Need to Do:
1. Download Mulberry Symbols (3,000+ symbols)
2. Extract to `public/symbols/mulberry/`
3. (Optional) Optimize images
4. Test and deploy

### Timeline Estimate:
- **Download symbols**: 30 minutes
- **Organize symbols**: 1 hour
- **Update code (copy examples)**: 30 minutes
- **Testing**: 1 hour
- **Total**: ~3 hours

---

## Next Steps

1. Download symbols from https://www.mulberrysymbols.org/
2. Extract to `public/symbols/mulberry/`
3. Copy the code examples above into your project
4. Test the application
5. Deploy with proper attribution

**Document Version**: 1.0
**Last Updated**: January 24, 2025
