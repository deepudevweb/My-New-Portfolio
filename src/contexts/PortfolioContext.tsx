import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { PortfolioData, getPortfolioData, savePortfolioData, resetPortfolioData, defaultPortfolioData } from '@/lib/portfolioData';

interface PortfolioContextType {
  data: PortfolioData;
  isLoading: boolean;
  updateData: (newData: Partial<PortfolioData>) => void;
  updateSection: <K extends keyof PortfolioData>(section: K, sectionData: PortfolioData[K]) => void;
  reset: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(defaultPortfolioData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadedData = getPortfolioData();
    setData(loadedData);
    setIsLoading(false);
  }, []);

  const updateData = useCallback((newData: Partial<PortfolioData>) => {
    setData((prev) => {
      const updated = { ...prev, ...newData };
      savePortfolioData(updated);
      return updated;
    });
  }, []);

  const updateSection = useCallback(<K extends keyof PortfolioData>(
    section: K,
    sectionData: PortfolioData[K]
  ) => {
    setData((prev) => {
      const updated = { ...prev, [section]: sectionData };
      savePortfolioData(updated);
      return updated;
    });
  }, []);

  const reset = useCallback(() => {
    resetPortfolioData();
    setData(defaultPortfolioData);
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, isLoading, updateData, updateSection, reset }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioContextType => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
