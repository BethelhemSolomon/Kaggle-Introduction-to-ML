import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, User, MapPin, Calendar, FileText } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { useApp } from '../contexts/AppContext';

interface SearchResult {
  type: 'speaker' | 'session' | 'venue' | 'abstract' | 'registration';
  title: string;
  content: string;
  url?: string;
  date?: string;
  location?: string;
}

export function AdvancedSearch() {
  const { searchQuery, setSearchQuery, searchResults, isSearchOpen, setIsSearchOpen } = useApp();
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'all', label: 'All', icon: Search },
    { id: 'speaker', label: 'Speakers', icon: User },
    { id: 'session', label: 'Sessions', icon: Calendar },
    { id: 'venue', label: 'Venue', icon: MapPin },
    { id: 'abstract', label: 'Abstracts', icon: FileText },
  ];

  // Mock search data - in a real app, this would come from your backend
  const searchData: SearchResult[] = [
    {
      type: 'speaker',
      title: 'Prof. Alemayehu Tadesse',
      content: 'Climate Change and Water Security in Africa',
      url: '#speakers',
      location: 'Addis Ababa University, Ethiopia'
    },
    {
      type: 'speaker',
      title: 'Dr. Meseret Bekele',
      content: 'Transboundary Water Cooperation in East Africa',
      url: '#speakers',
      location: 'Addis Ababa University, Ethiopia'
    },
    {
      type: 'session',
      title: 'Keynote 1: Water Security in the 21st Century',
      content: 'Main Hall - July 20, 2026',
      url: '#program',
      date: '2026-07-20T10:00:00Z',
      location: 'Main Hall'
    },
    {
      type: 'session',
      title: 'Climate Change and Water Resources',
      content: 'Plenary Session - July 20, 2026',
      url: '#program',
      date: '2026-07-20T12:00:00Z',
      location: 'Main Hall'
    },
    {
      type: 'venue',
      title: 'Addis Ababa University',
      content: 'Addis Ababa, Ethiopia',
      url: '#venue',
      location: 'Addis Ababa, Ethiopia'
    },
    {
      type: 'abstract',
      title: 'Water Security Challenges in Urban Africa',
      content: 'Abstract submission by Dr. Jane Smith',
      url: '#abstracts',
      date: '2026-03-15T00:00:00Z'
    }
  ];

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchData.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.location && item.location.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      if (selectedCategory !== 'all') {
        setFilteredResults(results.filter(item => item.type === selectedCategory));
      } else {
        setFilteredResults(results);
      }
    } else {
      setFilteredResults([]);
    }
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() && !recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev.slice(0, 4)]);
    }
  };

  const handleRecentSearch = (query: string) => {
    setSearchQuery(query);
    handleSearch(query);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilteredResults([]);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'speaker': return User;
      case 'session': return Calendar;
      case 'venue': return MapPin;
      case 'abstract': return FileText;
      default: return Search;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={(e) => {
      if (e.target === e.currentTarget) {
        setIsSearchOpen(false);
      }
    }}>
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
        <Card className="shadow-xl">
          <CardContent className="p-0">
            {/* Search Input */}
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search speakers, sessions, venue, abstracts..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-lg border bg-input-background outline-none focus:ring-2 focus:ring-primary"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filters */}
            <div className="p-4 border-b">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto">
              {searchQuery ? (
                filteredResults.length > 0 ? (
                  <div className="p-4 space-y-2">
                    {filteredResults.map((result, index) => {
                      const Icon = getResultIcon(result.type);
                      return (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => {
                            // Handle navigation to result
                            setIsSearchOpen(false);
                          }}
                        >
                          <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{result.title}</h4>
                            <p className="text-sm text-muted-foreground truncate">{result.content}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {result.type}
                              </Badge>
                              {result.date && (
                                <span className="text-xs text-muted-foreground">
                                  {formatDate(result.date)}
                                </span>
                              )}
                              {result.location && (
                                <span className="text-xs text-muted-foreground">
                                  {result.location}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No results found for "{searchQuery}"</p>
                    <p className="text-sm">Try different keywords or check spelling</p>
                  </div>
                )
              ) : (
                <div className="p-4">
                  {recentSearches.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3 flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Recent Searches</span>
                      </h4>
                      <div className="space-y-1">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            onClick={() => handleRecentSearch(search)}
                            className="w-full text-left p-2 rounded hover:bg-muted/50 text-sm text-muted-foreground"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-6">
                    <h4 className="text-sm font-medium mb-3">Popular Searches</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Climate Change', 'Water Security', 'Keynote Speakers', 'Registration', 'Abstract Submission'].map((term) => (
                        <button
                          key={term}
                          onClick={() => handleSearch(term)}
                          className="px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-sm transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
