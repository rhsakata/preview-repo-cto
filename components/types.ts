export interface AacSymbol {
  id: string;
  text: string;
  emoji: string;
  category: string;
  color: string;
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
