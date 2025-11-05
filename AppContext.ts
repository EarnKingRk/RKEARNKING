import { createContext, Dispatch, SetStateAction } from 'react';
import type { User, Screen } from '../types.ts';

interface AppContextType {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  currentScreen: Screen;
  setCurrentScreen: Dispatch<SetStateAction<Screen>>;
  logout: () => void;
  showToast: (message: string) => void;
  showWelcomeMessage: (name: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);