import React, { useState, useEffect } from 'react';
import { Search, Mic, Languages } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = 'Search' }) => {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'hi-IN'; // Default to Hindi, can be made dynamic

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        onSearch(transcript);
      };

      recognition.start();
    }
  };

  useEffect(() => {
    if (query.length > 2) {
      // Mock suggestions - replace with actual API call
      setSuggestions([
        `${query} in farming`,
        `${query} cultivation`,
        `${query} diseases`,
      ]);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="relative">
        <div className="flex items-center border-2 border-green-500 rounded-lg overflow-hidden bg-white">
          <Search className="w-5 h-5 ml-3 text-gray-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 focus:outline-none"
          />
          <button
            onClick={handleVoiceInput}
            className={`p-3 hover:bg-green-50 transition-colors ${
              isListening ? 'text-red-500' : 'text-gray-500'
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
          <button className="p-3 hover:bg-green-50 transition-colors text-gray-500">
            <Languages className="w-5 h-5" />
          </button>
        </div>
        
        {suggestions.length > 0 && (
          <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(suggestion);
                  onSearch(suggestion);
                  setSuggestions([]);
                }}
                className="w-full px-4 py-2 text-left hover:bg-green-50 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
    </form>
  );
};

export default SearchBar;