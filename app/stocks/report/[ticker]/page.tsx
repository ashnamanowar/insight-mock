"use client"
import React, { useMemo, useCallback, useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Droplet, TrendingUp, TrendingDown, Clock, BarChart2, Download, CheckCircle, Loader2, AlertTriangle, Scale, DollarSign, Zap } from 'lucide-react';

// --- TYPE DEFINITIONS (UPDATED for AAPL JSON) ---

interface CurrentMetrics {
    pe_ratio: number;
    eps: number;
    debt_to_equity: number;
    profit_margins: number;
    revenue_growth: number;
    market_cap: number;
    beta: number;
    dividend_yield: number;
}

interface FinancialAnalysis {
    pe_rating: string;
    pe_color: string;
    pe_analysis: string;
    debt_rating: string;
    debt_color: string;
    debt_analysis: string;
    profitability: string;
    profit_color: string;
    profit_analysis: string;
    growth_rating: string;
    growth_color: string;
    growth_analysis: string;
    overall_health: string;
    health_summary: string;
}

interface FinancialHealth {
    current_metrics: CurrentMetrics;
    quarterly_trends: any[];
    analysis: FinancialAnalysis;
}

interface NewsSentiment {
    positive_pct: number;
    neutral_pct: number;
    negative_pct: number;
    weighted_score: number;
    total_articles_analyzed: number;
}

interface RawModelInfo {
    model: string;
    sequence_length: number;
    epochs_trained: number;
    final_loss: number;
    validation_loss: number;
}

interface RawForecastData {
    dates: string[];
    base_case: number[];
    best_case: number[];
    worst_case: number[];
    confidence_interval: number;
    model_info: RawModelInfo;
}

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

interface ReportData {
    ticker: string;
    company_name: string;
    generated_at: string;
    company_overview: string;
    financial_health: FinancialHealth;
    news_sentiment: NewsSentiment;
    growth_outlook: string[];
    final_recommendation: string;
    risk_factors: string[]; // New field
    disclaimer: string;
    forecast_metrics: ForecastMetrics; // New field
    raw_forecast_data: RawForecastData;
}

interface ChartDataPoint {
    date: string;
    HistoricalPrice: number | null;
    BaseCase: number | null;
    BestCase: number | null;
    WorstCase: number | null;
}

// --- Static Data (AAPL Data) ---
const MOCK_API_DATA: ReportData = {
    "ticker": "AAPL",
    "company_name": "Apple Inc.",
    "generated_at": "2025-10-12T12:17:37.802471Z",
    "company_overview": "Apple Inc. is a world-renowned technology company specializing in the design, manufacture, and marketing of consumer electronics, including the iPhone, Mac, iPad, and wearables. A significant and growing part of its business is its Services division, which encompasses the App Store, Apple Music, iCloud, and Apple Pay, fostering a deeply integrated ecosystem. The company holds a dominant market position in the premium consumer electronics space, serving a global customer base that includes consumers, businesses, and government entities.",
    "financial_health": {
        "current_metrics": {
            "pe_ratio": 37.16212,
            "eps": 6.6,
            "debt_to_equity": 154.486,
            "profit_margins": 0.24295999,
            "revenue_growth": 0.096,
            "market_cap": 3639902470144,
            "beta": 1.094,
            "dividend_yield": 0.42
        },
        "quarterly_trends": [],
        "analysis": {
            "pe_rating": "Overvalued",
            "pe_color": "red",
            "pe_analysis": "P/E ratio of 37.16 suggests the stock is overvalued compared to industry averages, raising concerns about future margin compression.",
            "debt_rating": "High Risk",
            "debt_color": "red",
            "debt_analysis": "Debt-to-Equity ratio of 154.49 indicates a high debt burden, which creates vulnerability during periods of high interest rates.",
            "profitability": "Highly Profitable",
            "profit_color": "green",
            "profit_analysis": "Profit margin of 24.3% indicates exceptional efficiency and pricing power in its core markets.",
            "growth_rating": "Moderate Growth",
            "growth_color": "yellow",
            "growth_analysis": "Revenue growth of 9.6% indicates a moderate but stable expansion trajectory for a company of its scale.",
            "overall_health": "Fair",
            "health_summary": "Strengths include strong profitability concerns include high valuation, high debt burden."
        }
    },
    "news_sentiment": {
        "positive_pct": 20,
        "neutral_pct": 70,
        "negative_pct": 10,
        "weighted_score": 0.1182,
        "total_articles_analyzed": 10
    },
    "growth_outlook": [
        "The high-margin Services segment continues to be a primary growth driver, providing stable, recurring revenue streams.",
        "Persistent innovation in core product lines like the iPhone and Apple Watch drives consistent hardware upgrade cycles.",
        "Expansion opportunities exist in emerging markets where there is growing demand for premium consumer electronics.",
        "Development of new product categories, such as augmented reality and artificial intelligence integration, presents long-term growth potential.",
        "The current revenue growth of 9.6% indicates a moderate but healthy expansion trajectory for a company of its scale."
    ],
    "final_recommendation": "A 'Hold' recommendation is issued for Apple Inc. The company exhibits exceptional financial strength, evidenced by a robust profit margin of 24.3%. However, this is offset by significant risks, including a high valuation with a P/E ratio of 37.16 and a substantial debt burden reflected in its 154.49 Debt-to-Equity ratio. While Apple's market leadership and profitability are undeniable, the current stock price appears to fully incorporate these strengths, suggesting limited near-term upside for new capital.",
    "risk_factors": [
        "Valuation risk is a key concern, with a P/E ratio of 37.16 suggesting the stock is overvalued compared to industry peers, potentially limiting future returns.",
        "The company carries a high level of debt, with a Debt-to-Equity ratio of 154.49, which could increase financial vulnerability during economic downturns.",
        "Apple faces escalating regulatory scrutiny globally concerning its App Store practices and market dominance, which could result in significant fines or mandated changes to its business model.",
        "Heavy reliance on a complex global supply chain, particularly concentrated in China, exposes the company to geopolitical tensions and potential production disruptions."
    ],
    "disclaimer": "AI-generated report for educational purposes only. Not financial advice. Investments are subject to market risks.",
    "forecast_metrics": {
        "current_price": 245.27,
        "predicted_price": 231.35,
        "expected_return_percent": -5.68,
        "trend": "bearish",
        "risk_level": "Low",
        "time_horizon": "30 days",
        "confidence": "95%",
        "status": "completed",
        "generated_at": "2025-10-12T12:21:15.108134+00:00"
    },
    "raw_forecast_data": {
        "dates": [
            "2025-10-11", "2025-10-12", "2025-10-13", "2025-10-14", "2025-10-15", "2025-10-16", "2025-10-17", "2025-10-18", "2025-10-19", "2025-10-20", 
            "2025-10-21", "2025-10-22", "2025-10-23", "2025-10-24", "2025-10-25", "2025-10-26", "2025-10-27", "2025-10-28", "2025-10-29", "2025-10-30", 
            "2025-10-31", "2025-11-01", "2025-11-02", "2025-11-03", "2025-11-04", "2025-11-05", "2025-11-06", "2025-11-07", "2025-11-08", "2025-11-09"
        ],
        "base_case": [
            253.01, 252.12, 251.14, 250.18, 249.25, 248.37, 247.53, 246.72, 245.93, 245.16, 
            244.39, 243.64, 242.90, 242.16, 241.44, 240.72, 240.01, 239.31, 238.62, 237.93, 
            237.25, 236.57, 235.90, 235.24, 234.58, 233.93, 233.28, 232.63, 231.99, 231.35
        ],
        "best_case": [
            264.57, 263.63, 262.61, 261.60, 260.64, 259.72, 258.84, 257.99, 257.16, 256.35, 
            255.55, 254.77, 253.99, 253.22, 252.47, 251.71, 250.97, 250.24, 249.51, 248.80, 
            248.08, 247.38, 246.68, 245.98, 245.29, 244.61, 243.93, 243.25, 242.58, 241.91
        ],
        "worst_case": [
            241.45, 240.60, 239.67, 238.75, 237.87, 237.03, 236.23, 235.45, 234.70, 233.96, 
            233.23, 232.51, 231.80, 231.10, 230.41, 229.73, 229.05, 228.38, 227.72, 227.06, 
            226.41, 225.77, 225.13, 224.50, 223.87, 223.24, 222.62, 222.00, 221.39, 220.78
        ],
        "confidence_interval": 0.045672934502363205,
        "model_info": {
            "model": "Enhanced LSTM Neural Network",
            "sequence_length": 60,
            "epochs_trained": 20,
            "final_loss": 0.001856861519627273,
            "validation_loss": 0.0045672934502363205
        }
    }
};


// --- DATA MAPPING AND HELPERS ---

// Helper to format date strings
const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const useChartData = (report: ReportData | null): ChartDataPoint[] => {
    return useMemo(() => {
        if (!report) return [];

        const rawData = report.raw_forecast_data;
        const currentPrice = report.forecast_metrics.current_price;
        
        if (!rawData || !rawData.base_case || rawData.base_case.length === 0 || 
            !rawData.dates || rawData.dates.length === 0) {
            return [];
        }
        
        const historicalLength = 20; 
        
        // 1. Generate Historical Dates (simulated, starting before the first forecast date)
        const historicalDates = Array.from({ length: historicalLength }, (_, i) => {
            const date = new Date(rawData.dates[0]);
            date.setDate(date.getDate() - (historicalLength - i));
            return formatDate(date.toISOString().split('T')[0]);
        });

        // 2. Generate Historical Prices (simulated smooth curve leading to the current/first forecast price)
        const historicalData: ChartDataPoint[] = historicalDates.map((date, i) => {
            // Smoothly transition the price to the 'current_price' in the last historical point
            const delta = currentPrice - (currentPrice * 0.95); // 5% below current price
            const price = (currentPrice * 0.95) + (i * (delta / historicalLength)) + (Math.sin(i * 0.3) * 1.0); 
            return {
                date,
                HistoricalPrice: parseFloat(price.toFixed(2)),
                BaseCase: null,
                BestCase: null,
                WorstCase: null,
            };
        });

        // 3. Format Forecast Data
        const forecastData: ChartDataPoint[] = rawData.dates.map((dateStr, i) => ({
            date: formatDate(dateStr),
            // Link the historical price to the first base case price
            HistoricalPrice: null, 
            BaseCase: rawData.base_case[i],
            BestCase: rawData.best_case[i],
            WorstCase: rawData.worst_case[i],
        }));

        // Merge and link the historical to the forecast at the junction
        const mergedData = [...historicalData];
        if (mergedData.length > 0) {
            // Set the HistoricalPrice for the last historical point to the actual current price
            mergedData[mergedData.length - 1].HistoricalPrice = currentPrice;
            
            // Link the last historical point's forecast values to the first forecast point's values
            mergedData[mergedData.length - 1] = {
                ...mergedData[mergedData.length - 1],
                BaseCase: forecastData[0].BaseCase,
                BestCase: forecastData[0].BestCase,
                WorstCase: forecastData[0].WorstCase,
            };
        }

        // The first element of forecastData is redundant as it's merged into the last historical point
        return [...mergedData.slice(0, -1), ...forecastData]; 
    }, [report]);
};

// --- API SIMULATION HOOK ---

const useDynamicReportData = () => {
    const [reportData, setReportData] = useState<ReportData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchReportData = async () => {
            try {
                // Simulating successful API fetch
                // await new Promise(resolve => setTimeout(resolve, 1500)); 
                const data: ReportData = MOCK_API_DATA as any; // Cast for simplified type assignment
                setReportData(data);
                setIsLoading(false);
            } catch (err) {
                console.error("API Fetch Error:", err);
                setError("Failed to load report data. Please check the API connection.");
                setIsLoading(false);
            }
        };

        fetchReportData();
    }, []);

    return { reportData, isLoading, error };
};

// --- Custom Components ---

interface SectionProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}
const Section: React.FC<SectionProps> = ({ title, children, className = '' }) => (
    <div className={`p-6 border-t border-gray-300 print:p-4 ${className}`}>
        <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-widest">{title}</h2>
        {children}
    </div>
);

interface FinancialMetricCardProps {
    label: string;
    value: string | number;
    analysis?: string;
    icon: React.ReactNode;
    color?: string;
}
const FinancialMetricCard: React.FC<FinancialMetricCardProps> = ({ label, value, analysis, icon, color = 'text-gray-600' }) => (
    <div className="bg-white p-5 rounded-none border border-gray-300 h-full flex flex-col justify-between">
        <div>
            <div className="flex items-center space-x-3 mb-2">
                <span className={color}>{icon}</span>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{label}</p>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{value}</p>
        </div>
        {analysis && (
            <p className="mt-4 text-xs text-gray-600 leading-snug italic border-t pt-3 border-gray-200">
                {analysis}
            </p>
        )}
    </div>
);

interface SentimentGaugeProps {
    label: string;
    percentage: number;
    color: string;
}
const SentimentGauge: React.FC<SentimentGaugeProps> = ({ label, percentage, color }) => (
    <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-gray-700 font-medium">{label}</span>
            <span className={`text-sm font-extrabold ${color.replace('bg', 'text')}`}>{`${percentage.toFixed(1)}%`}</span>
        </div>
        <div className={`h-1.5 rounded-full bg-gray-200 overflow-hidden`}>
            <div
                className={`h-full rounded-full transition-all duration-500 ${color}`}
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    </div>
);

// Recharts Tooltip Props (Unchanged)
interface RechartsTooltipPayload {
    name: string;
    value: number;
    color: string;
    dataKey: string;
}
interface CustomTooltipProps {
    active?: boolean;
    payload?: RechartsTooltipPayload[];
    label?: string;
}
const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-3 bg-white border border-gray-400 shadow-lg rounded-sm text-xs">
                <p className="font-bold text-gray-900 mb-1">{label}</p>
                {payload.map((p, index) => (
                    p.value !== null && (
                        <p key={p.dataKey || index} style={{ color: p.color }} className="my-0.5">
                            {p.name}: <span className="font-extrabold">${p.value.toFixed(2)}</span>
                        </p>
                    )
                ))}
            </div>
        );
    }
    return null;
};

// --- Report Content Component (Uses New Data Paths) ---

const ReportContent: React.FC<{ data: ReportData }> = ({ data }) => {
    const chartData = useChartData(data); 
    const formatYAxis = useCallback((tick: number) => `$${tick.toFixed(2)}`, []);

    const CHART_COLORS = {
        historical: '#4b5563', 
        baseCase: '#1d4ed8',   
        bestCase: '#059669',   
        worstCase: '#ef4444',   
        confidenceBand: '#f3f4f6',
    };
    
    const { current_metrics: metrics, analysis } = data.financial_health;
    const { news_sentiment: sentiment, forecast_metrics: forecast } = data;


    // Determine final recommendation color
    const recommendationText = data.final_recommendation.toLowerCase();
    const recommendationColor = recommendationText.includes('buy') ? 'border-green-600 bg-green-50/50' : 
                                recommendationText.includes('sell') ? 'border-red-600 bg-red-50/50' : 'border-yellow-600 bg-yellow-50/50';

    // Helper for analysis colors
    const getRatingColor = (color: string) => {
        if (color === 'red') return 'text-red-600';
        if (color === 'green') return 'text-green-600';
        return 'text-yellow-600';
    };

    return (
        <>
            {/* --- Header Section --- */}
            <header className="p-6 bg-white text-gray-900 border-b border-gray-400 print:p-4">
                <h1 className="text-3xl font-extrabold mb-1 tracking-tight">
                    {data.company_name} (<span className="text-gray-600">{data.ticker}</span>)
                </h1>
                <p className="text-sm font-normal text-gray-500">
                    AI-Powered Financial Report | Generated: {new Date(data.generated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
            </header>

            {/* --- Company Overview --- */}
            <Section title="Company Profile">
                <p className="text-gray-800 leading-relaxed text-base">
                    {data.company_overview}
                </p>
            </Section>
            <hr className="border-gray-200" />


            {/* --- Financial Health --- */}
            <Section title="Key Financial Metrics" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FinancialMetricCard
                    label="P/E Ratio"
                    value={metrics.pe_ratio.toFixed(2)} 
                    analysis={analysis.pe_analysis}
                    icon={<Scale size={18} />}
                    color={getRatingColor(analysis.pe_color)}
                />
                <FinancialMetricCard
                    label="Debt/Equity Ratio"
                    value={metrics.debt_to_equity.toFixed(2)} 
                    analysis={analysis.debt_analysis}
                    icon={<Clock size={18} />}
                    color={getRatingColor(analysis.debt_color)}
                />
                 <FinancialMetricCard
                    label="Profit Margin"
                    value={`${(metrics.profit_margins * 100).toFixed(1)}%`} 
                    analysis={analysis.profit_analysis}
                    icon={<DollarSign size={18} />}
                    color={getRatingColor(analysis.profit_color)}
                />
                <FinancialMetricCard
                    label="EPS (TTM)"
                    value={`$${metrics.eps.toFixed(2)}`} 
                    analysis={`Revenue growth: ${(metrics.revenue_growth * 100).toFixed(1)}%`}
                    icon={<BarChart2 size={18} />}
                />
            </Section>
            <hr className="border-gray-200" />


            {/* --- Market Sentiment --- */}
            <Section title="News Sentiment Analysis">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-2 space-y-4">
                        <SentimentGauge label="Positive Coverage" percentage={sentiment.positive_pct} color="bg-green-600" />
                        <SentimentGauge label="Neutral Coverage" percentage={sentiment.neutral_pct} color="bg-gray-400" /> 
                        <SentimentGauge label="Negative Coverage" percentage={sentiment.negative_pct} color="bg-red-600" />
                        <p className="text-xs text-gray-500 mt-4 italic">
                            Analysis based on **{sentiment.total_articles_analyzed}** articles from key financial news sources.
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-6 rounded-none border border-gray-300 h-full bg-gray-50">
                        <p className="text-xs text-gray-600 mb-1 font-medium uppercase tracking-wider">Weighted Sentiment Score</p>
                        <p className="text-5xl font-extrabold">
                            <span className={`${sentiment.weighted_score > 0.05 ? 'text-green-700' : sentiment.weighted_score < -0.05 ? 'text-red-700' : 'text-gray-700'}`}>
                                {sentiment.weighted_score.toFixed(3)}
                            </span>
                        </p>
                        <p className="text-xs text-gray-500 mt-2">Score close to 0 indicates mixed/neutral sentiment.</p>
                    </div>
                </div>
            </Section>
            <hr className="border-gray-200" />


            {/* --- Price History & Forecast (Chart) --- */}
            <Section title={`${forecast.time_horizon} Price Forecast (${data.raw_forecast_data.model_info.model})`}>
                <div className="h-96 w-full print:h-[500px]">
                    <ResponsiveContainer width="100%" height="100%">
                        {chartData.length > 0 ? (
                            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                                <XAxis dataKey="date" tickFormatter={(date: string) => date.slice(5)} interval={Math.floor(chartData.length / 10)} minTickGap={20} fontSize={10} stroke="#9ca3af" />
                                <YAxis domain={['dataMin - 5', 'dataMax + 5']} tickFormatter={formatYAxis} fontSize={10} stroke="#9ca3af" />
                                <Tooltip content={<CustomTooltip />} />
                                
                                {/* Confidence Interval Band */}
                                <Area type="monotone" dataKey="WorstCase" stroke="none" fill={CHART_COLORS.confidenceBand} isAnimationActive={false} name="Confidence Band (WorstCase)" />
                                <Area type="monotone" dataKey="BestCase" stroke="none" fill={CHART_COLORS.confidenceBand} isAnimationActive={false} name="Confidence Band (BestCase)" />
                                
                                {/* Forecast Lines */}
                                <Line type="monotone" dataKey="BestCase" stroke={CHART_COLORS.bestCase} strokeWidth={1} dot={false} name="Predicted Best Case" />
                                <Line type="monotone" dataKey="WorstCase" stroke={CHART_COLORS.worstCase} strokeWidth={1} dot={false} name="Predicted Worst Case" />
                                <Line type="monotone" dataKey="BaseCase" stroke={CHART_COLORS.baseCase} strokeWidth={2.5} dot={false} name="Predicted Base Case" />

                                {/* Historical Line */}
                                <Line type="monotone" dataKey="HistoricalPrice" stroke={CHART_COLORS.historical} strokeWidth={2} dot={false} name="Historical Price" />
                                
                                {/* Custom Legend */}
                                <g className="text-xs text-gray-700 font-medium">
                                    <text x="50" y="30" fill={CHART_COLORS.historical}>Historical Price</text>
                                    <rect x="30" y="25" width="10" height="2" fill={CHART_COLORS.historical} />

                                    <text x="220" y="30" fill={CHART_COLORS.baseCase}>Predicted Base Case</text>
                                    <rect x="200" y="25" width="10" height="2" fill={CHART_COLORS.baseCase} />
                                </g>
                            </AreaChart>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500 border border-dashed border-gray-300">
                                Chart data is unavailable or incomplete.
                            </div>
                        )}
                    </ResponsiveContainer>
                </div>
                <div className='mt-6 p-4 bg-gray-50 border border-gray-300 text-sm text-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <div className='flex flex-col'>
                        <span className='font-bold text-gray-900'>Current Price:</span>
                        <span className='text-xl font-extrabold text-gray-800'>${forecast.current_price.toFixed(2)}</span>
                    </div>
                    <div className='flex flex-col'>
                        <span className='font-bold text-gray-900'>Predicted Price ({forecast.time_horizon}):</span>
                        <span className='text-xl font-extrabold text-gray-800'>${forecast.predicted_price.toFixed(2)}</span>
                    </div>
                    <div className='flex flex-col'>
                        <span className='font-bold text-gray-900'>Expected Return:</span>
                        <span className={`text-xl font-extrabold ${forecast.expected_return_percent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {forecast.expected_return_percent.toFixed(2)}%
                        </span>
                    </div>
                    <div className='md:col-span-3 text-xs pt-2 border-t border-gray-300 mt-2'>
                        <p>The **{data.raw_forecast_data.model_info.model}** model forecasts a **{forecast.trend.toUpperCase()}** trend, projecting a price within the range of **${data.raw_forecast_data.worst_case[data.raw_forecast_data.worst_case.length - 1].toFixed(2)}** to **${data.raw_forecast_data.best_case[data.raw_forecast_data.best_case.length - 1].toFixed(2)}**.</p>
                    </div>
                </div>
            </Section>
            <hr className="border-gray-200" />


            {/* --- Growth Outlook --- */}
            <Section title="Strategic Growth Outlook">
                <ul className="list-disc list-outside space-y-4 pl-5 text-base text-gray-800">
                    {data.growth_outlook.map((point: string, index: number) => (
                        <li key={index} className="pl-1 leading-relaxed">{point}</li>
                    ))}
                </ul>
            </Section>
            <hr className="border-gray-200" />

            {/* --- Risk Factors (NEW SECTION) --- */}
            <Section title="Key Risk Factors">
                <ul className="list-disc list-outside space-y-4 pl-5 text-base text-red-800">
                    {data.risk_factors.map((point: string, index: number) => (
                        <li key={index} className="pl-1 leading-relaxed"><Zap size={14} className='inline mr-2 text-red-500' />{point}</li>
                    ))}
                </ul>
            </Section>
            <hr className="border-gray-200" />


            {/* --- Final Recommendation --- */}
            <Section title="Final Investment Recommendation" className="bg-gray-50">
                <p className={`text-gray-900 leading-relaxed text-lg font-extrabold mb-6 p-4 border-l-4 ${recommendationColor} shadow-sm`}>
                    {data.final_recommendation}
                </p>
                <div className="p-3 bg-gray-100 border border-gray-300 rounded text-sm text-gray-700 font-medium">
                    <strong className="mr-1">Regulatory Disclaimer:</strong> {data.disclaimer}
                </div>
            </Section>
        </>
    );
};

// --- Main App Component (Wrapper) ---
const App: React.FC = () => {
    const { reportData, isLoading, error } = useDynamicReportData();
    const [downloading, setDownloading] = useState(false);
    
    const handleDownload = () => {
        if (!reportData) return;
        setDownloading(true);
        window.print(); // Triggers the browser's print dialog (saves as PDF option)
        
        // Simulating the completion of the download process after a slight delay
        setTimeout(() => {
            setDownloading(false);
        }, 1000);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
                <div className="flex flex-col items-center p-8 bg-white rounded-lg shadow-xl border border-gray-300">
                    <Loader2 size={32} className="text-gray-900 animate-spin mb-4" />
                    <p className="text-xl font-semibold text-gray-900">Loading Financial Report...</p>
                    <p className="text-sm text-gray-500 mt-2">Fetching live data and running model forecast.</p>
                </div>
            </div>
        );
    }

    if (error || !reportData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
                <div className="max-w-md flex flex-col items-center p-8 bg-white rounded-lg shadow-xl border border-red-500">
                    <AlertTriangle size={32} className="text-red-600 mb-4" />
                    <p className="text-xl font-semibold text-gray-900">Error Loading Report</p>
                    <p className="text-sm text-gray-500 text-center mt-2">{error || "Data is missing or malformed. Please check the API response format."}</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
            <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-none border border-gray-400">
                
                {/* --- Action Bar (Non-Printable) --- */}
                <div className="flex justify-between items-center p-4 bg-white sticky top-0 z-10 border-b border-gray-300 print:hidden">
                    <p className="text-xs font-bold uppercase text-gray-600 tracking-widest">
                        {reportData.ticker} Report
                    </p>
                    <button
                        onClick={handleDownload}
                        className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded-none border border-gray-900 shadow-md hover:bg-gray-700 transition duration-150 ease-in-out disabled:bg-gray-400"
                        disabled={downloading}
                    >
                        {downloading ? (
                            <>
                                <CheckCircle size={16} />
                                <span>Generating PDF...</span>
                            </>
                        ) : (
                            <>
                                <Download size={16} />
                                <span>Download PDF</span>
                            </>
                        )}
                    </button>
                </div>
                
                {/* --- The Report Content --- */}
                <ReportContent data={reportData} />

            </div>
        </div>
    );
};

export default App;
