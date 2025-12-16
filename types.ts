import { ElementType } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'ejecutivos' | 'entradas' | 'platos_mar' | 'platos_tierra' | 'compartir' | 'infantil' | 'bebidas' | 'postres';
  isPopular?: boolean; // New flag for highlighting items
  imageUrl?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppSection {
  HOME = 'home',
  PLANNER = 'planner'
}

export type PlannerContext = 'event' | 'dish' | 'general';

export interface CategoryTheme {
  id: string;
  label: string;
  color: string; // Tailwind class base
  gradient: string;
  icon: ElementType;
}