"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { TrendingUp } from "lucide-react";
import SearchBarWithLivePrices from "@/components/searchbar";

type StockData = {
  symbol: string;
  name: string;
  price: number;
  changePercent: string;
  changeDirection: "up" | "down";
  url: string;
};

type Ticker = {
  type: string;
  symbol: string;
  price: string;
  change: number;
  positive: boolean;
  name?: string;
};

const popularTickers: Ticker[] = [
  { type: "ETF", symbol: "SPY", price: "653.02", change: -2.78, positive: false },
  { type: "STOCK", symbol: "AAPL", price: "172.30", change: 1.25, positive: true },
  { type: "STOCK", symbol: "TSLA", price: "413.49", change: -5.33, positive: false },
  { type: "ETF", symbol: "QQQ", price: "589.50", change: -3.6, positive: false },
  { type: "STOCK", symbol: "NVDA", price: "183.16", change: -5.14, positive: false },
];

// --- Components ---
const Header = () => (
  <header className="w-full bg-white shadow-md sticky top-0 z-50">
    <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Logo />
        <span className="font-bold text-2xl text-gray-900">Insight Invest</span>
      </div>
    </nav>
  </header>
);

const Logo = () => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    <svg width="32" height="32" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#1e40af" />
      <rect x="35" y="35" width="30" height="30" fill="white" rx="5" />
    </svg>
  </motion.div>
);
interface StockDatas {
  symbol: string;
  name: string;
  price: number;
}

// Define props interface for the component
interface SearchBarWithLivePricesProps {
  stocks: StockDatas[];
}

const Hero = ({ stocks }: { stocks: StockData[] }) => {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a company name or ticker symbol");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 lg:px-12 pt-24 bg-gradient-to-b from-white to-blue-50">
      <BackgroundBlobs />

      <div className="flex-1 max-w-xl space-y-6 z-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          Smarter <span className="text-blue-700">Market Decisions</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-700 leading-relaxed"
        >
          Empower your investing with AI-driven insights, live market metrics, and intelligent forecasts.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          className="w-full mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <div className="flex gap-2 items-center">
            <SearchBarWithLivePrices stocks={stocks} />
          </div>
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="mt-2 text-red-600 font-semibold"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-blue-100 border border-blue-200 rounded-lg px-5 py-3 text-blue-800 font-medium"
          >
            Searching for <strong>{query.toUpperCase()}</strong>... (demo)
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-sm text-gray-500 mt-4"
        >
          💡 Try tickers like <em>AAPL</em>, <em>NVDA</em>, <em>MSFT</em>
        </motion.p>
      </div>

      <motion.div
        className="flex-1 max-w-lg w-full mt-12 lg:mt-0 z-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <FinancialIllustration />
      </motion.div>
    </section>
  );
};

// --- Ticker Cards ---
const TickerCard = ({ type, symbol, price, change, positive }: Ticker) => (
  <motion.div
    className="bg-white border border-gray-100 rounded-xl p-4 shadow hover:shadow-md transition"
    whileHover={{ scale: 1.03 }}
  >
    <div className="flex justify-between items-start mb-2">
      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">{type}</span>
      <span className="text-lg font-bold text-gray-800">{symbol}</span>
    </div>
    <div className="text-right">
      <p className="text-xl font-semibold text-gray-900">${price}</p>
      <p className={`text-sm font-bold ${positive ? "text-blue-600" : "text-red-500"}`}>
        {positive ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
      </p>
    </div>
  </motion.div>
);

const PopularTickers = () => (
  <section className="py-20 px-6 lg:px-12 bg-white">
    <div className="text-center mb-10 flex justify-center items-center gap-2">
      <span className="text-blue-600 text-2xl"><TrendingUp /></span>
      <h3 className="text-lg font-semibold text-gray-800">Popular Today</h3>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
      {popularTickers.map((ticker) => (
        <TickerCard key={ticker.symbol} {...ticker} />
      ))}
    </div>
  </section>
);

// --- Features Section ---
const FeaturesSection = () => {
  const features = [
    { title: "Live Market Data", desc: "Get real-time prices and metrics.", icon: MarketResearchIcon },
    { title: "Fundamental Analysis", desc: "Review key company indicators.", icon: FinancialMetricsIcon },
    { title: "AI Forecasting", desc: "Predict future trends with ML.", icon: AiPredictionIcon },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-3 gap-12 bg-blue-50 text-gray-900">
      {features.map(({ title, desc, icon: Icon }, idx) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: idx * 0.3 }}
          className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl flex flex-col items-center text-center"
        >
          <Icon className="w-12 h-12 mb-4 text-blue-600" />
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-600">{desc}</p>
        </motion.article>
      ))}
    </section>
  );
};

// --- Financial Illustration ---
function FinancialIllustration() {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
    >
      <defs>
        <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3b82f6" offset="0%" />
          <stop stopColor="#1e3a8a" offset="100%" />
        </linearGradient>
      </defs>
      <rect x="50" y="250" width="40" height="120" fill="url(#blueGrad)" rx="8" />
      <rect x="120" y="210" width="40" height="160" fill="url(#blueGrad)" rx="8" />
      <rect x="190" y="180" width="40" height="190" fill="url(#blueGrad)" rx="8" />
      <rect x="260" y="130" width="40" height="240" fill="url(#blueGrad)" rx="8" />
      <rect x="330" y="170" width="40" height="200" fill="url(#blueGrad)" rx="8" />
      <rect x="400" y="110" width="40" height="260" fill="url(#blueGrad)" rx="8" />
      <rect x="470" y="90" width="40" height="280" fill="url(#blueGrad)" rx="8" />
    </svg>
  );
}

// --- Background blobs ---
function BackgroundBlobs() {
  return (
    <>
      <motion.div className="absolute top-0 left-1/2 w-[400px] h-[400px] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2], transition: { duration: 7, repeat: Infinity, repeatType: "mirror" } }} />
      <motion.div className="absolute bottom-20 right-10 w-[350px] h-[350px] bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl opacity-20"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.3, 0.2], transition: { duration: 9, repeat: Infinity, repeatType: "mirror" } }} />
    </>
  );
}

// --- Icons ---
function MarketResearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 3v18h18"/><path d="M9 17v-6a2 2 0 1 1 4 0v6"/><path d="M13 9l3 3 3-3"/></svg>;
}
function FinancialMetricsIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><line x1="12" y1="6" x2="12" y2="12"/><line x1="12" y1="12" x2="16" y2="14"/></svg>;
}
function AiPredictionIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><polyline points="8 12 12 16 16 12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>;
}

// --- Main HomePage ---
export default function Home() {
  const [stocks, setStocks] = useState<StockData[]>([]);

  useEffect(() => {
    const FINNHUB_API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY;
    const fetchStocks = async () => {
      try {
        const results = await Promise.all(popularTickers.map(async (t) => {
          try {
            const res = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${t.symbol}&token=${FINNHUB_API_KEY}`);
            const { c, pc } = res.data;
            return { symbol: t.symbol, name: t.name || t.symbol, price: c, changePercent: ((c - pc)/pc*100).toFixed(2)+"%", changeDirection: c-pc>=0?"up":"down", url: `/stocks/${t.symbol.toLowerCase()}` };
          } catch { return null; }
        }));
        setStocks(results.filter((s): s is StockData => s!==null));
      } catch {}
    };
    fetchStocks();
  }, []);

  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header />
      <Hero stocks={stocks} />
      <FeaturesSection />
      <PopularTickers />
      <footer className="mt-32 mb-12 text-center text-sm select-none text-gray-500">
        © 2025 InsightInvest
      </footer>
    </div>
  );
}
