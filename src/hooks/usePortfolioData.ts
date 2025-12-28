import { useState, useEffect, useCallback } from 'react';
import { PortfolioData, getPortfolioData, savePortfolioData, resetPortfolioData, defaultPortfolioData } from '@/lib/portfolioData';

export const usePortfolioData = () => {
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

  return { data, isLoading, updateData, updateSection, reset };
};
