"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const FINNHUB_API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";

// 🔹 Fetch autocomplete suggestions (tickers & names)
async function searchStocks(query: string) {
  if (!FINNHUB_API_KEY) throw new Error("Missing FINNHUB API KEY");
  if (!query) return [];

  try {
    const res = await fetch(`${BASE_URL}/search?q=${query}&token=${FINNHUB_API_KEY}`);
    const data = await res.json();
    return (data.result || []).slice(0, 8); // show top 8 matches
  } catch (err) {
    console.error("Error fetching suggestions:", err);
    return [];
  }
}
interface StockData {
  symbol: string;
  name: string;
  price: number;
}
interface SearchBarWithLivePricesProps {
  stocks: StockData[];
}

const SearchBarWithLivePrices: React.FC<SearchBarWithLivePricesProps> = ({ stocks }) => {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  // ⏱️ Debounce search term
  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      setDebouncedTerm(searchTerm.trim());
    }, 300);

    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    };
  }, [searchTerm]);

  // 🔍 Fetch autocomplete suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!debouncedTerm) {
        setSuggestions([]);
        return;
      }
      const results = await searchStocks(debouncedTerm);
      setSuggestions(results);
    };
    fetchSuggestions();
  }, [debouncedTerm]);

  // 🖱️ Handle outside click (close dropdown)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current !== e.target
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ⌨️ Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0) {
          const ticker = suggestions[highlightedIndex].symbol;
          router.push(`/stocks/${ticker}`);
          setShowDropdown(false);
          setSearchTerm("");
          setHighlightedIndex(-1);
        }
        break;
      case "Escape":
        setShowDropdown(false);
        break;
      default:
        break;
    }
  };

  const highlightMatch = (text: string = "", query: string) => {
    if (!query) return [<span key={0}>{text}</span>];
    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-yellow-200 text-gray-900">
          {part}
        </mark>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  // 🧭 Navigate on selection
  const handleSelect = (ticker: string) => {
    router.push(`/stocks/${ticker}`);
    setShowDropdown(false);
    setSearchTerm("");
  };

  return (
    <div className="relative w-full max-w-lg" ref={dropdownRef}>
      <input
        ref={inputRef}
        type="text"
        value={searchTerm}
        placeholder="Search by company or ticker (e.g. Apple, TSLA)"
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setShowDropdown(true);
        }}
        onFocus={() => setShowDropdown(true)}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-2 rounded-md bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* 🔽 Dropdown for autocomplete */}
      {showDropdown && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-72 overflow-y-auto">
          {suggestions.length === 0 && debouncedTerm ? (
            <div className="px-4 py-3 text-sm text-gray-500 text-center">
              No results found
            </div>
          ) : (
            <ul>
              {suggestions.map((item, index) => (
                <li
                  key={item.symbol}
                  className={`cursor-pointer px-4 py-3 ${
                    index === highlightedIndex
                      ? "bg-blue-100"
                      : "hover:bg-gray-100"
                  }`}
                  onMouseDown={() => handleSelect(item.symbol)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  <p className="font-semibold text-gray-900 text-sm">
                    {highlightMatch(item.description, debouncedTerm)}
                  </p>
                  <p className="text-xs text-gray-500">{item.symbol}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBarWithLivePrices;
