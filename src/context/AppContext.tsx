import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AnalysisResponse, ApiKeyConfig, AudiencePreset, HistoryItem, Theme } from '../types';

interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  text: string;
}

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  inputText: string;
  setInputText: (text: string) => void;
  audience: AudiencePreset;
  setAudience: (aud: AudiencePreset) => void;
  analysis: AnalysisResponse | null;
  setAnalysis: (res: AnalysisResponse | null) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (state: boolean) => void;
  selectedSuggestionIndex: number;
  setSelectedSuggestionIndex: (idx: number) => void;
  apiKeyConfig: ApiKeyConfig;
  setApiKeyConfig: (config: ApiKeyConfig) => void;
  history: HistoryItem[];
  addToHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
  isApiKeyModalOpen: boolean;
  setIsApiKeyModalOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  addToast: (text: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const SAMPLE_COPY_PRESETS = [
  {
    title: 'Complex Error Message',
    text: 'Authentication attempt failed due to an unforeseen validation constraint mismatch. Please ensure that your provided login credentials satisfy our systemic complexity parameters before attempting re-authentication.',
  },
  {
    title: 'Confusing Onboarding Step',
    text: 'In order to utilize the platform capabilities, it is strictly recommended that users navigate to account settings to verify multi-factor authentication preferences prior to workspace initialization.',
  },
  {
    title: 'Obscure Button & Helper Text',
    text: 'Execute submission of documentation for asynchronous backend batch synchronization processing.',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('clarifyai-theme') as Theme) || 'dark';
  });

  const [inputText, setInputText] = useState<string>(SAMPLE_COPY_PRESETS[0].text);
  const [audience, setAudience] = useState<AudiencePreset>('general');
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState<number>(0);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [apiKeyConfig, setApiKeyConfigState] = useState<ApiKeyConfig>(() => {
    const saved = localStorage.getItem('clarifyai-api-config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        /* ignore */
      }
    }
    return { provider: 'mock', key: '' };
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('clarifyai-history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        /* ignore */
      }
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('clarifyai-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setApiKeyConfig = (config: ApiKeyConfig) => {
    setApiKeyConfigState(config);
    localStorage.setItem('clarifyai-api-config', JSON.stringify(config));
  };

  const addToHistory = (item: HistoryItem) => {
    setHistory((prev) => {
      const updated = [item, ...prev.slice(0, 19)];
      localStorage.setItem('clarifyai-history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('clarifyai-history');
  };

  const addToast = (text: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        inputText,
        setInputText,
        audience,
        setAudience,
        analysis,
        setAnalysis,
        isAnalyzing,
        setIsAnalyzing,
        selectedSuggestionIndex,
        setSelectedSuggestionIndex,
        apiKeyConfig,
        setApiKeyConfig,
        history,
        addToHistory,
        clearHistory,
        isApiKeyModalOpen,
        setIsApiKeyModalOpen,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
