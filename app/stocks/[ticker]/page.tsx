"use client"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { ReactNode, useEffect, useState,type FC, type ComponentType, type MouseEventHandler } from 'react';
import { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import {
  ResponsiveContainer,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  ReferenceLine,
  CartesianGrid,
  ReferenceDot,
  Legend,
  TooltipProps, LineChart, Line,
} from 'recharts';
import axios from 'axios';
import quickData from '@/lib/data/quick.json';
const response=quickData


interface NewsArticleType {
  ticker: string;
  title: string;
  description: string;
  timeAgo: string;
  category: string;
}

interface ApiResponse {
  ticker: string;
  news_articles: {
    title: string;
    text_preview: string;
    sentiment: string;
  }[];
}
const ProfitabilityIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      <path d="m9 12 2 2 4-4"></path>
  </svg>
);
const EntryPointIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
      <path d="m12 8 4 4-4 4M8 12h8"></path>
  </svg>
);
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
      <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);
const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
);
interface ScorecardItemProps {
  icon: ReactNode;
  title: string;
  tag: string;
  tagColor: 'low' | 'high' | 'avg' | 'good';
  description: string;
  isUnlocked: boolean;
}

interface FactorCardProps {
  title: string;
  color: "green" | "red";
  items?: string[];
}
const FactorCard: React.FC<FactorCardProps> = ({ title, color, items }) => (
  <div
    className={`flex-1 bg-white border rounded-xl shadow-sm p-4 ${
      color === "green" ? "border-green-300" : "border-red-300"
    }`}
  >
    <h3
      className={`text-lg font-semibold mb-3 ${
        color === "green" ? "text-green-700" : "text-red-700"
      }`}
    >
      {title}
    </h3>
    <ul className="space-y-2 text-slate-600 text-sm">
    {items && items.map((point, index) => (
    <li key={index}>• {point}</li>
  ))}
    </ul>
  </div>
);
interface GrowthApiResponse {
  growth_outlook: string[];
  risk_factors: string[];
  final_recommendation: string;
  disclaimer: string;
}

const GrowthParams: React.FC = () => {
  const [data, setData] = useState<GrowthApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGrowthData = async () => {
      try {
        // const response = await fetch("/api");

        // if (!response.ok) {
        //   throw new Error(`HTTP error! Status: ${response.status}`);
        // }

        // const apiResponse: GrowthApiResponse = await response.json();
        setData(quickData);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchGrowthData();
  }, []);

  if (loading)
    return <p className="text-gray-500 py-4">Loading growth insights...</p>;

  if (error)
    return <p className="text-red-500 py-4">Error loading data: {error}</p>;

  if (!data) return null;

  return (
    <main className="flex-1 relative">
  <div className="flex flex-col lg:flex-row gap-8">
        <FactorCard
          title="Stock Growth Drivers"
          color="green"
          items={data.growth_outlook}
        />
        <FactorCard
          title="Stock Risk Factors"
          color="red"
          items={data.risk_factors}
        />
      </div>

      <div className="mt-8 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Final Recommendation</h2>
        <p className="text-slate-700 leading-relaxed">
          {data.final_recommendation}
        </p>
      </div>

      <p className="text-xs text-slate-500 mt-4 italic">{data.disclaimer}</p>

      <div className="absolute bottom-0 right-0 flex gap-3 text-slate-500">
        <button className="p-1 hover:bg-slate-100 rounded-full">
          <CopyIcon />
        </button>
        <button className="p-1 hover:bg-slate-100 rounded-full">
          <ExpandIcon />
        </button>
        <button className="p-1 hover:bg-slate-100 rounded-full">
          <OptionsIcon />
        </button>
      </div>
    </main>
  );
};

const NewsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2z"></path><line x1="10" y1="12" x2="14" y2="12"></line><line x1="12" y1="10" x2="12" y2="14"></line></svg>
);
const MarketUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);
const TriangleUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19L21 5H3L12 19Z" fill="currentColor"></path></svg>
);


const getSentiment = () => {
  const sentiments = ['positive', 'negative', 'neutral'];
  return sentiments[Math.floor(Math.random() * sentiments.length)];
};

interface SentimentTagProps {
  sentiment: string;
}

const SentimentTag: React.FC<SentimentTagProps> = ({ sentiment }) => {
  let bgColor = '';
  let textColor = '';
  let text = '';

  switch (sentiment) {
      case 'positive':
          bgColor = 'bg-green-100';
          textColor = 'text-green-800';
          text = 'Positive';
          break;
      case 'negative':
          bgColor = 'bg-red-100';
          textColor = 'text-red-800';
          text = 'Negative';
          break;
      case 'neutral':
      default:
          bgColor = 'bg-blue-100';
          textColor = 'text-blue-800';
          text = 'Neutral';
          break;
  }

  return (
      <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${bgColor} ${textColor}`}>
          {text}
      </span>
  );
};
interface FilterButtonProps {
  icon: ComponentType; // React component type (no props assumed)
  label: string;
  isActive: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

const FilterButton: FC<FilterButtonProps> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
              ? 'bg-indigo-500 text-white'
              : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
      }`}
      onClick={onClick}
  >
      <Icon />
      <span>{label}</span>
  </button>
);
interface NewsArticleProps {
  ticker: string;
  title: string;
  description: string;
  timeAgo: string;
  category: string;
}
// --- News Article Card ---
const NewsArticle: React.FC<NewsArticleProps> = ({ ticker, title, description, timeAgo, category }) => {
  // Extract sentiment from category string (e.g., 'Sentiment: POSITIVE')
  let sentiment = 'neutral';
  if (category && category.toLowerCase().includes('positive')) sentiment = 'positive';
  else if (category && category.toLowerCase().includes('negative')) sentiment = 'negative';
  else if (category && category.toLowerCase().includes('neutral')) sentiment = 'neutral';

  return (
    <div className="pb-4 mb-4 border-b border-slate-200 last:border-b-0 last:pb-0 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {ticker} <TriangleUpIcon />
        </span>
        <SentimentTag sentiment={sentiment} />
      </div>
      <h3 className="text-base font-semibold text-slate-800 leading-tight mb-2">{title}</h3>
      <p className="text-sm text-slate-600 line-clamp-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
        {description}
      </p>
      <div className="flex text-xs text-slate-500 mt-3">
        <span className="uppercase font-semibold">{timeAgo}</span>
        <span className="mx-2">•</span>
        <span className="uppercase font-medium">{category}</span>
      </div>
    </div>
  );
};


// --- Main News Sidebar Component ---
const NewsSidebar: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<"News">("News");
  const [newsData, setNewsData] = useState<NewsArticleType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchNewsData = async (): Promise<void> => {
      try {
        // const response = await fetch("/api/news");

        // if (!response.ok) {
        //   throw new Error(`HTTP error! Status: ${response.status}`);
        // }

        // const apiResponse: ApiResponse = await quickData.json();

        const mappedNews: NewsArticleType[] = quickData.news_articles.map(
          (article) => ({
            ticker: quickData.ticker,
            title: article.title,
            description: article.text_preview,
            timeAgo: "Few hours ago",
            category: `Sentiment: ${article.sentiment.toUpperCase()}`,
          })
        );

        setNewsData(mappedNews);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  if (loading) {
    return (
      <div className="w-[380px] bg-white p-6 rounded-xl shadow-md border border-slate-200">
        <p className="text-gray-500">Loading news...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-[380px] bg-white p-6 rounded-xl shadow-md border border-slate-200">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="w-[380px] bg-white p-6 rounded-xl shadow-md border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Today's news and events
        </h2>
        <button className="flex items-center gap-1 text-indigo-600 text-sm font-semibold hover:text-indigo-800">
          Market <MarketUpIcon />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <FilterButton
          icon={NewsIcon}
          label="News"
          isActive={activeFilter === "News"}
          onClick={() => setActiveFilter("News")}
        />
      </div>

      <div className="space-y-4">
        {newsData.map((article, index) => (
          <NewsArticle key={index} {...article} />
        ))}
      </div>
    </div>
  );
};



interface ForecastMetrics {
  current_price: number;
  predicted_price: number;
  expected_return_percent: number;
  trend: string;
  risk_level: string;
  time_horizon: string;
  confidence: string;
  status: string;
  generated_at: string;
}

interface RawForecastData {
  dates: string[];
  base_case: number[];
  best_case: number[];
  worst_case: number[];
  confidence_interval: number;
  model_info: {
    model: string;
    sequence_length: number;
    epochs_trained: number;
    final_loss: number;
    validation_loss: number;
  };
}

interface ForecastResponse {
  forecast_metrics: ForecastMetrics;
  raw_forecast_data: RawForecastData;
}

const ForecastDashboard: React.FC = () => {
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        

        const json = quickData

        // Optional: validate structure here
        if (!json.forecast_metrics || !json.raw_forecast_data) {
          throw new Error("Incomplete data");
        }

        setData(json);
      } catch (err) {
        console.error("Error fetching forecast:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, []);

  if (loading) {
    return <div className="text-center text-lg font-semibold mt-10">Loading forecast...</div>;
  }

  if (error || !data) {
    return <div className="text-center text-red-500 mt-10">Failed to load forecast data.</div>;
  }

  const { forecast_metrics, raw_forecast_data } = data;

  const chartData = raw_forecast_data?.dates?.map((date, i) => ({
    date,
    Base: raw_forecast_data.base_case[i],
    Best: raw_forecast_data.best_case[i],
    Worst: raw_forecast_data.worst_case[i],
  })) ?? [];

  const recommendation =
    forecast_metrics.expected_return_percent > 5
      ? "Buy"
      : forecast_metrics.expected_return_percent < -3
      ? "Sell"
      : "Hold";

  const recommendationColor =
    recommendation === "Buy"
      ? "text-green-600"
      : recommendation === "Sell"
      ? "text-red-600"
      : "text-yellow-500";

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-lg mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">📈 Stock Forecast Overview</h2>

      {/* Forecast Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        <Metric label="Current Price" value={`$${forecast_metrics.current_price.toFixed(2)}`} />
        <Metric label="Predicted Price" value={`$${forecast_metrics.predicted_price.toFixed(2)}`} />
        <Metric label="Expected Return" value={`${forecast_metrics.expected_return_percent.toFixed(2)}%`} />
        <Metric label="Trend" value={forecast_metrics.trend} />
        <Metric label="Risk Level" value={forecast_metrics.risk_level} />
        <Metric label="Time Horizon" value={forecast_metrics.time_horizon} />
        <Metric label="Confidence" value={forecast_metrics.confidence} />
        <Metric label="Status" value={forecast_metrics.status} />
      </div>

      {/* Recommendation */}
      <div className="text-center mb-10">
        <p className="text-lg font-medium">Recommendation:</p>
        <p className={`text-3xl font-bold ${recommendationColor}`}>{recommendation}</p>
      </div>

      {/* Chart */}
      <div className="h-96">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Base" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Best" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Worst" stroke="#ef4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center text-gray-500">No forecast data available to display.</div>
        )}
      </div>

      {/* Model Info */}
      <div className="mt-10 border-t pt-6 text-sm text-gray-600">
        <p><strong>Model:</strong> {raw_forecast_data.model_info.model}</p>
        <p><strong>Epochs Trained:</strong> {raw_forecast_data.model_info.epochs_trained}</p>
        <p><strong>Validation Loss:</strong> {raw_forecast_data.model_info.validation_loss.toFixed(6)}</p>
        <p><strong>Generated At:</strong> {new Date(forecast_metrics.generated_at).toLocaleString()}</p>
      </div>
    </div>
  );
};

const Metric: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center shadow-sm">
    <p className="text-gray-600 text-sm">{label}</p>
    <p className="text-lg font-semibold text-gray-900">{value}</p>
  </div>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const ExpandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
  </svg>
);

const OptionsIcon = () => (
   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle>
  </svg>
);


// --- Reusable Metric Component ---

// --- Section Components ---
// 📊 MetricItem Component
interface MetricItemProps {
  label: string;
  value: string | number;
}


const MetricItem: React.FC<MetricItemProps> = ({ label, value }) => (
  <div className="flex flex-col items-start">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="text-lg font-semibold text-slate-800">{value}</p>
  </div>
);

// 🧮 Types for API response
interface FinancialMetrics {
  pe_ratio: number;
  eps: number;
  debt_to_equity: number;
  profit_margins: number;
  revenue_growth: number;
  market_cap: number;
  beta: number;
  dividend_yield: number;
}



// 📈 Component
const KeyMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState<FinancialMetrics | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  type FinancialHealthResponse = {
    company_name: string;
    financial_health: {
      score: number;
      tag: 'low' | 'avg' | 'good' | 'high';  // based on your app
      rating: string;
    };
  };
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        // const response = await fetch("/api/news");

        // if (!response.ok) {
        //   throw new Error(`HTTP error! Status: ${response.status}`);
        // }

        // const apiResponse: FinancialHealthResponse = quickData as FinancialHealthResponse;
        setName(quickData.company_name?? "Apple");
        setMetrics(quickData.financial_health.current_metrics);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading)
    return <p className="text-gray-500 py-4">Loading key metrics...</p>;

  if (error)
    return <p className="text-red-500 py-4">Error loading data: {error}</p>;

  if (!metrics) return null;

  // 🧩 Convert data into a display-ready list
  const metricItems: { label: string; value: string }[] = [
    { label: "P/E Ratio", value: metrics.pe_ratio.toFixed(2) },
    { label: "Earnings Per Share (EPS)", value: metrics.eps.toFixed(2) },
    { label: "Debt to Equity", value: metrics.debt_to_equity.toFixed(2) },
    {
      label: "Profit Margins",
      value: (metrics.profit_margins * 100).toFixed(2) + "%",
    },
    {
      label: "Revenue Growth",
      value: (metrics.revenue_growth * 100).toFixed(2) + "%",
    },
    {
      label: "Market Cap",
      value:
        "₹" +
        (metrics.market_cap / 1_00_00_000_000).toFixed(2) +
        " Lakh Cr", // Indian units for readability
    },
    { label: "Beta", value: metrics.beta.toFixed(2) },
    { label: "Dividend Yield", value: metrics.dividend_yield.toFixed(2) + "%" },
  ];

  return (
    <div className="py-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          {name} Performance & Key Metrics
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-6">
        {metricItems.map((item) => (
          <MetricItem key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </div>
  );
};


type CircularProgressProps = {
  percentage: number;
};

const CircularProgress = ({ percentage }: CircularProgressProps) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
      <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-full h-full" viewBox="0 0 120 120">
              {/* Background circle */}
              <circle className="text-emerald-100" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="60" cy="60" />
              {/* Progress circle */}
              <circle
                  className="text-emerald-500"
                  strokeWidth="10"
                  stroke="currentColor"
                  fill="transparent"
                  r={radius}
                  cx="60"
                  cy="60"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  transform="rotate(-90 60 60)"
              />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-emerald-600">
              {percentage}%
          </span>
      </div>
  );
};

const AnalystRatings = () => (
  <div className="py-4">
      <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-800">HDFCBANK Analyst Ratings & Forecast</h2>
              <InfoIcon />
          </div>
          <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
              Detailed Forecast →
          </a>
      </div>
      <div className="flex items-center gap-12 p-6 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-6">
              <CircularProgress percentage={95} />
              <div>
                  <p className="text-base text-slate-700">
                      Analysts have suggested that investors can{' '}
                      <strong className="font-bold text-slate-900">buy this stock</strong>
                  </p>
                  <p className="text-sm text-slate-500 mt-1">from 39 analysts</p>
              </div>
          </div>
          <div className="flex-1 grid grid-cols-3 gap-8">
              <div className="flex items-center gap-2">
                  <LockIcon />
                  <div>
                      <p className="text-sm text-slate-500">Price Upside</p>
                      <p className="font-semibold text-indigo-500">Pro Only</p>
                  </div>
              </div>
              <div className="flex items-center gap-2">
                  <LockIcon />
                  <div>
                      <p className="text-sm text-slate-500">Earnings Growth</p>
                      <p className="font-semibold text-indigo-500">Pro Only</p>
                  </div>
              </div>
               <div className="flex items-center gap-2">
                  <LockIcon />
                  <div>
                      <p className="text-sm text-slate-500">Rev. Growth</p>
                      <p className="font-semibold text-indigo-500">Pro Only</p>
                  </div>
              </div>
          </div>
      </div>
  </div>
);

interface CompanyProfileData {
  company_name: string;
  company_overview: string;
}

interface CompanyResponse {
  company_overview: CompanyProfileData;
}

const CompanyProfile: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        // const response = await fetch("/api/news");

        // if (!response.ok) {
        //   throw new Error(`HTTP error! Status: ${response.status}`);
        // }

        // const quickData: CompanyResponse = await response.json();
        setProfile(quickData);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyProfile();
  }, []);

  if (loading)
    return <p className="text-gray-500 py-4">Loading company profile...</p>;

  if (error)
    return <p className="text-red-500 py-4">Error loading data: {error}</p>;

  if (!profile) return null;

  return (
    <div className="py-4">
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        {profile.company_name} Company Profile
      </h2>

      <div className="relative bg-white rounded-lg p-4 shadow-sm border border-slate-100">
        <p className="text-base text-slate-600 leading-relaxed">
          {profile.company_overview}
        </p>

        <div className="absolute bottom-3 right-3 flex gap-3 text-slate-500">
          <button className="hover:text-slate-700">
            <ExpandIcon />
          </button>
          <button className="hover:text-slate-700">
            <OptionsIcon />
          </button>
        </div>
      </div>
    </div>
  );
};


// --- Mock Data for the Chart ---
const chartData = [
  { time: '09:16AM', price: 981.5 }, { time: '09:25AM', price: 982.05 },
  { time: '09:30AM', price: 979.8 }, { time: '09:40AM', price: 981.1 },
  { time: '09:50AM', price: 979.0 }, { time: '10:00AM', price: 978.5 },
  { time: '10:15AM', price: 979.5 }, { time: '10:30AM', price: 980.0 },
  { time: '10:45AM', price: 981.2 }, { time: '11:00AM', price: 980.8 },
  { time: '11:15AM', price: 979.9 }, { time: '11:30AM', price: 981.5 },
  { time: '11:45AM', price: 982.1 }, { time: '12:00PM', price: 982.5 },
  { time: '12:15PM', price: 983.0 }, { time: '12:30PM', price: 982.4 },
  { time: '12:45PM', price: 983.5 }, { time: '01:00PM', price: 984.2 },
  { time: '01:15PM', price: 986.2 }, { time: '01:30PM', price: 985.5 },
  { time: '01:45PM', price: 984.8 }, { time: '02:00PM', price: 985.0 },
  { time: '02:15PM', price: 985.8 }, { time: '02:30PM', price: 983.5 },
  { time: '02:45PM', price: 984.0 }, { time: '03:00PM', price: 982.0 },
  { time: '03:15PM', price: 980.0 }, { time: '03:29PM', price: 979.2 },
];
const prevClose = 977.10;

// --- SVG Icons ---
const BookmarkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
  </svg>
);
const ShareIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
        <polyline points="16 6 12 2 8 6"></polyline>
        <line x1="12" y1="2" x2="12" y2="15"></line>
    </svg>
);
// const LockIcon = () => (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//         <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//     </svg>
// );
interface PayloadItem {
  value?: number | string;
  payload: {
    time?: string;
    [key: string]: any;
  };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: PayloadItem[] | null;
}

const CustomTooltip: FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length > 0) {
    const first = payload[0];
    const value = first.value;
    const time = first.payload.time;

    // Check that value is a number before calling toFixed
    const displayValue =
      typeof value === 'number' ? value.toFixed(2) : value ?? 'N/A';

    return (
      <div className="bg-slate-50/90 p-2 border border-slate-200 rounded-lg shadow-lg text-center">
        <p className="font-semibold text-sm text-slate-800">{`₹ ${displayValue}`}</p>
        <p className="text-xs text-slate-500">{time ?? 'Unknown time'}</p>
      </div>
    );
  }
  return null;
};
// --- Main Components ---
interface StockQuote {
  c: number; // Current price
  d: number; // Change
  dp: number; // Percent change
  pc: number; // Previous close
}


interface StockQuote {
  c: number;
  d: number;
  dp: number;
  pc: number;
}
interface HeaderProps {
  symbol: string;
}

interface StockQuote {
  c: number; // current price
  d: number; // change
  dp: number; // percent change
  pc: number; // previous close
}

const Header: React.FC<HeaderProps> = ({ symbol }) => {
  const apiKey = process.env.NEXT_PUBLIC_FINNHUB_API_KEY;
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(true);
  const ticker = symbol.toUpperCase();

  useEffect(() => {
    if (!symbol || !apiKey) return;
  
    const fetchStockData = async () => {
      try {
        const [quoteRes, profileRes] = await Promise.all([
          fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${apiKey}`),
          fetch(`https://finnhub.io/api/v1/stock/profile2?symbol=${ticker}&token=${apiKey}`) 
        ]);
  
        const quoteData = await quoteRes.json();
        const profileData = await profileRes.json();
  
        setQuote(quoteData);
        setCompanyName(profileData.name || ticker); // Add fallback in case name is missing
      } catch (err) {
        console.error("Error fetching stock data:", err);
      } finally {
        setLoading(false);
      }
    };
  
    fetchStockData();
  }, [ticker, apiKey]);
  
  if (loading) return <p>Loading price...</p>;
  if (!quote) return <p>No data available</p>;

  const price = quote.c || quote.pc;
  const change = quote.d || price - quote.pc;
  const percent = quote.dp || ((price - quote.pc) / quote.pc) * 100;
  const isPositive = change >= 0;

  return (
    <header className="pb-6 border-b border-slate-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col gap-1">  
      <h1 className="text-2xl font-semibold text-slate-900">{companyName || ticker}  ({ticker})</h1>
      <p
        className={`text-lg font-medium ${
          isPositive ? "text-green-600" : "text-red-600"
        }`}
      >
        ₹{price.toFixed(2)}{" "}
        {isPositive ? "+" : "-"}
        {Math.abs(change).toFixed(2)} ({isPositive ? "+" : "-"}
        {Math.abs(percent).toFixed(2)}%)
      </p>
      </div>
      <Link href={`/stocks/report/${ticker}`}>
  <Button
    variant="ghost"
    className="bg-blue-600 text-white rounded-full px-4 py-2"
  >
    <span className="font-medium">Generate Report</span>
  </Button>
</Link>
      </div>
    </header>
  );
};






const Sidebar = () => (
  <aside className="w-[280px] flex-shrink-0 space-y-5">
    <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 p-5 text-white">
      <h3 className="text-lg font-bold">Save 40% on Pro!</h3>
      <p className="text-sm opacity-90 mt-1 mb-4">Unlock Pro and make smart investments.</p>
      <button className="w-full bg-white text-indigo-600 font-semibold py-2 px-4 rounded-lg hover:bg-slate-100">
        Sign Up and Unlock
      </button>
    </div>
    <div className="border border-slate-200 rounded-xl p-4">
      <h4 className="font-semibold text-slate-800 mb-4">HDFCBANK Stock Scorecard</h4>
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="font-medium text-sm">Performance</span>
            <LockIcon />
          </div>
          <p className="text-xs text-slate-500 mb-2">Hasn't fared well - amongst the low performers</p>
          <span className="text-xs font-medium bg-red-100 text-red-800 py-0.5 px-2 rounded-md">Low</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="font-medium text-sm">Valuation</span>
            <LockIcon />
          </div>
          <p className="text-xs text-slate-500 mb-2">Seems to be overvalued vs the market average</p>
          <span className="text-xs font-medium bg-red-100 text-red-800 py-0.5 px-2 rounded-md">High</span>
        </div>
      </div>
    </div>
  </aside>
);




// Types for API response
interface TimeSeriesResponse {
  values: Array<{
    datetime: string;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }>;
  meta: {
    symbol: string;
    interval: string;
    currency: string;
    exchange: string;
    type: string;
  };
  status?: string;
  message?: string;
}

// Types for chart data
interface ChartDataPoint {
  time: string;
  price: number;
}

// Type-safe custom tooltip

const CustomTooltips: React.FC<TooltipProps<ValueType, NameType>> = (props) => {
  const { active, payload, label } = props as any; // Type assertion as last resort
  
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border rounded shadow text-sm">
        <p className="text-slate-500">{label}</p>
        <p className="font-semibold text-slate-800">₹{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const StockChart: React.FC = () => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [prevClose, setPrevClose] = useState<number>(0);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        const res = await axios.get<TimeSeriesResponse>('https://api.twelvedata.com/time_series', {
          params: {
            symbol: 'AAPL',
            interval: '5min',
            outputsize: 30,
            apikey: 'e78ab77df0b34ba0abcbc01a9b7025e3',
          },
        });

        const { values } = res.data;
        const reversed = values.reverse(); // Oldest to newest

        const formattedData: ChartDataPoint[] = reversed.map((item) => ({
          time: new Date(item.datetime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          price: parseFloat(item.close),
        }));

        setChartData(formattedData);
        setPrevClose(parseFloat(reversed[1]?.close || '0'));
      } catch (error) {
        console.error('Error fetching stock data:', error);
      }
    };

    fetchStockData();
  }, []);

  const high = chartData.length ? Math.max(...chartData.map((d) => d.price)) : 0;
  const low = chartData.length ? Math.min(...chartData.map((d) => d.price)) : 0;
  const returns =
    chartData.length > 1
      ? (((chartData[chartData.length - 1].price - chartData[0].price) / chartData[0].price) * 100).toFixed(2)
      : '0.00';

  return (
    <div className="border border-slate-200 rounded-xl p-4">
      <div className="flex justify-between items-center px-2 pb-4">
        <div className="flex gap-6">
          <div>
            <span className="text-sm text-slate-500 block">High</span>
            <strong className="text-base font-semibold text-slate-800">₹{high.toFixed(2)}</strong>
          </div>
          <div>
            <span className="text-sm text-slate-500 block">Low</span>
            <strong className="text-base font-semibold text-slate-800">₹{low.toFixed(2)}</strong>
          </div>
          <div>
            <span className="text-sm text-slate-500 block">Returns</span>
            <strong
              className={`text-base font-semibold ${
                parseFloat(returns) >= 0 ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {parseFloat(returns) >= 0 ? '+' : ''}
              {returns}%
            </strong>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button className="px-3 py-1 text-sm font-semibold text-slate-800 bg-white rounded-md shadow-sm">1D</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">1W</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">1M</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">1Y</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">5Y</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">Max</button>
          <button className="px-3 py-1 text-sm font-medium text-slate-600">SIP</button>
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d32f2f" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#d32f2f" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
            <Tooltip content={<CustomTooltips />} cursor={{ stroke: '#9ca3af', strokeDasharray: '3 3' }} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#d32f2f"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPrice)"
            />
            <ReferenceLine
              y={prevClose}
              label={{
                value: `Prev. Close\n₹${prevClose.toFixed(2)}`,
                position: 'insideBottomLeft',
                fill: '#64748b',
                fontSize: 12,
              }}
              stroke="#9ca3af"
              strokeDasharray="3 3"
            />
            {chartData.length > 0 && (
              <ReferenceDot
                x={chartData[chartData.length - 1].time}
                y={chartData[chartData.length - 1].price}
                r={6}
                fill="#d32f2f"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};



const MainContent = () => (

  <main className="flex-1 px-4 sm:px-6 md:px-8">
    {/* Navigation Tabs */}
    <nav className="flex flex-wrap gap-2 sm:gap-6 border-b border-slate-200 mb-4">
      <a
        href="#"
        className="py-2 px-3 text-blue-600 border-b-2 border-blue-600 font-semibold text-sm sm:text-base"
      >
        Overview
      </a>
      {/* <a href="#" className="py-2 px-3 text-slate-600 hover:text-slate-900 font-medium text-sm sm:text-base">Sentiment</a> */}
      {/* <a
        href="#"
        className="py-2 px-3 text-slate-600 hover:text-slate-900 font-medium text-sm sm:text-base"
      >
        Forecasts
      </a>
      <a
        href="#"
        className="py-2 px-3 text-slate-600 hover:text-slate-900 font-medium text-sm sm:text-base"
      >
        Financials
      </a> */}
    </nav>

    {/* Charts and Metrics */}
    <div className="flex flex-col gap-6">
      <StockChart  />

      <KeyMetrics />

      <CompanyProfile />

      <GrowthParams />
      <ForecastDashboard/>
    </div>
  </main>
);
export default function StockAnalysis({ params }: { params: Promise<{ ticker: string }> }) {
  // ✅ Proper unwrapping for new Next.js versions
  const { ticker } = React.use(params);
  console.log(ticker)

  return (
  <div className="bg-white min-h-screen font-sans text-slate-800 w-full">
      <div className="max-w-7xl mx-auto p-6">
        <Header symbol={ticker} />
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <MainContent  />
          </div>
          <div className="w-full lg:w-1/4">
            <NewsSidebar  />
          </div>
        </div>
      </div>

      <div className="bg-white font-sans">
        <div className="max-w-7xl mx-auto p-8 divide-y divide-slate-200"></div>
      </div>
    </div>
  );
}