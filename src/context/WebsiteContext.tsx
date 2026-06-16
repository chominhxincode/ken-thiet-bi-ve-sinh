'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { dataService, isLiveMode } from '@/services/dataService';
import { Category, Product, Slider, Combo, Post, Inquiry, QuoteRequest } from '@/services/mockData';

interface WebsiteContextType {
  settings: any;
  pages: any;
  categories: Category[];
  products: Product[];
  sliders: Slider[];
  combos: Combo[];
  posts: Post[];
  inquiries: Inquiry[];
  quoteRequests: QuoteRequest[];
  isLoading: boolean;
  isDemoMode: boolean;
  refreshData: () => Promise<void>;
  isQuoteOpen: boolean;
  setIsQuoteOpen: (open: boolean) => void;
  quoteMessage: string;
  setQuoteMessage: (msg: string) => void;
}

const WebsiteContext = createContext<WebsiteContextType | undefined>(undefined);

export const WebsiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<any>({});
  const [pages, setPages] = useState<any>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [sliders, setSliders] = useState<Slider[]>([]);
  const [combos, setCombos] = useState<Combo[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(true);
  
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteMessage, setQuoteMessage] = useState('');

  const refreshData = useCallback(async () => {
    try {
      const live = isLiveMode();
      setIsDemoMode(!live);

      const [
        fetchedSettings,
        fetchedPages,
        fetchedCategories,
        fetchedProducts,
        fetchedSliders,
        fetchedCombos,
        fetchedPosts,
        fetchedInquiries,
        fetchedQuotes,
      ] = await Promise.all([
        dataService.getSettings(),
        dataService.getPages(),
        dataService.getCategories(),
        dataService.getProducts(),
        dataService.getSliders(),
        dataService.getCombos(),
        dataService.getPosts(),
        dataService.getInquiries(),
        dataService.getQuoteRequests(),
      ]);

      setSettings(fetchedSettings || {});
      setPages(fetchedPages || {});
      setCategories((fetchedCategories || []).filter(c => c.is_active));
      setProducts((fetchedProducts || []).filter(p => p.is_active));
      setSliders((fetchedSliders || []).filter(s => s.is_active));
      setCombos((fetchedCombos || []).filter(c => c.is_active));
      setPosts((fetchedPosts || []).filter(p => p.is_active));
      setInquiries(fetchedInquiries || []);
      setQuoteRequests(fetchedQuotes || []);
    } catch (error) {
      console.error('Error refreshing website context data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <WebsiteContext.Provider
      value={{
        settings,
        pages,
        categories,
        products,
        sliders,
        combos,
        posts,
        inquiries,
        quoteRequests,
        isLoading,
        isDemoMode,
        refreshData,
        isQuoteOpen,
        setIsQuoteOpen,
        quoteMessage,
        setQuoteMessage,
      }}
    >
      {children}
    </WebsiteContext.Provider>
  );
};

export const useWebsite = () => {
  const context = useContext(WebsiteContext);
  if (context === undefined) {
    throw new Error('useWebsite must be used within a WebsiteProvider');
  }
  return context;
};
