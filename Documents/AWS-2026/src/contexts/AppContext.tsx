'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AppContextType {
  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: any[];
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  
  
  // Conference data
  conferenceData: {
    startDate: string;
    endDate: string;
    venue: string;
    city: string;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const conferenceData = {
    startDate: '2026-07-20T09:00:00Z',
    endDate: '2026-07-23T18:00:00Z',
    venue: 'Addis Ababa University',
    city: 'Addis Ababa, Ethiopia'
  };

  // Search functionality
  useEffect(() => {
    if (searchQuery.trim()) {
      // This would typically search through your content
      // For now, we'll implement a basic search
      const results = performSearch(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const performSearch = (query: string) => {
    // This is a placeholder - in a real app, you'd search through your content
    const searchableContent = [
      { type: 'speaker', title: 'Prof. Aisha Mohammed', content: 'Climate Change and Water Security' },
      { type: 'session', title: 'Keynote 1: Water Security in the 21st Century', content: 'Main Hall' },
      { type: 'venue', title: 'KICC', content: 'Nairobi, Kenya' },
      // Add more searchable content
    ];

    return searchableContent.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.content.toLowerCase().includes(query.toLowerCase())
    );
  };

  const value: AppContextType = {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearchOpen,
    setIsSearchOpen,
    conferenceData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
