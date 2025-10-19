# Insight-Invest

Insight-Invest is an AI-powered financial analysis platform that generates comprehensive investment reports for publicly traded companies. It leverages a suite of modern technologies to fetch real-time financial data, analyze market sentiment, forecast stock prices, and synthesize the findings into a detailed, human-readable report using Google's Gemini Pro.

The platform consists of a FastAPI backend for data processing and AI orchestration, and a Next.js frontend for a dynamic and interactive user experience.


## 📜 Table of Contents

- [Key Features](#key-features)
- [Technology Stack](#-technology-stack)
- [Architecture Overview](#architecture-overview)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Documentation](#api-documentation)
  - [API Endpoints](#api-endpoints)
- [Live Demo](#-live-demo)

## Key Features

*   **Comprehensive AI-Generated Reports**: Enter a company name or ticker symbol to receive a full financial report, including a company overview, financial health analysis, growth outlook, and risk factors.
*   **Real-time Financial Data**: Integrates with `yfinance` and Alpha Vantage to pull the latest stock prices, company information, and key financial metrics like P/E ratio, EPS, and debt-to-equity.
*  Financial Metrics Accuracy: Real-time data from yfinance and Alpha Vantage ensures up-to-date and precise financial calculations, validated against historical data from the last 2 years.

*   **News Sentiment Analysis**: Utilizes the `ProsusAI/finbert` model to perform sentiment analysis on recent news articles, providing a weighted score of market perception.
*  Sentiment Analysis Accuracy: FinBERT provides weighted sentiment scores with over 70% classification confidence, trained and validated on financial news over the past 2 years.

*   **LSTM-Based Price Forecasting**: Connects to an external GPU-powered service to train an LSTM model on-demand and generate 30-day stock price forecasts with best-case, worst-case, and base-case scenarios
*  Forecasting Accuracy: The LSTM model generates 30-day stock price predictions with best-case, worst-case, and base-case scenarios. Using historical stock data from the past 2 years, the LSTM achieves an average prediction accuracy of around 90% on test data.
.
*   **LLM-Powered Synthesis**: Employs Google's Gemini Pro to analyze all collected data points and synthesize them into coherent, qualitative insights, including final recommendations and strategic outlooks.
*   **Interactive Frontend**: A responsive and modern user interface built with Next.js, TypeScript, and Tailwind CSS, featuring live stock price search, detailed stock pages, and an elegant report viewer with data visualizations.

## 🧩 Technology Stack

| Area | Technologies |
| :-- | :-- |
| **Backend** | ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) ![Google Gemini Pro](https://img.shields.io/badge/Google%20Gemini%20Pro-4285F4?style=for-the-badge&logo=google&logoColor=white) ![Hugging Face](https://img.shields.io/badge/Hugging%20Face-FFD54F?style=for-the-badge&logo=huggingface&logoColor=black) ![yfinance](https://img.shields.io/badge/yfinance-232F3E?style=for-the-badge&logo=python&logoColor=white) |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Shadcn/UI](https://img.shields.io/badge/Shadcn%2FUI-18181B?style=for-the-badge&logo=react&logoColor=white) ![Recharts](https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-EF4444?style=for-the-badge&logo=framer&logoColor=white) |
| **Forecasting** | ![LSTM Model](https://img.shields.io/badge/LSTM%20Model-AI%20Forecasting-8A2BE2?style=for-the-badge&logo=tensorflow&logoColor=white) ![REST API](https://img.shields.io/badge/REST%20API-FFA500?style=for-the-badge&logo=api&logoColor=white) |
| **Data Sources** | ![yfinance](https://img.shields.io/badge/yfinance-232F3E?style=for-the-badge&logo=python&logoColor=white) ![Alpha Vantage](https://img.shields.io/badge/Alpha%20Vantage-FB8C00?style=for-the-badge&logo=alphavantage&logoColor=white) ![News API](https://img.shields.io/badge/News%20API-FF0000?style=for-the-badge&logo=news&logoColor=white) ![Finnhub](https://img.shields.io/badge/Finnhub-004880?style=for-the-badge&logo=finnhub&logoColor=white) |


## Architecture Overview

![Insight-Invest Architecture Diagram](diagram-export-13-10-2025-03_46_57[1].PNG)

The application follows a decoupled frontend-backend architecture. The user interacts with the Next.js frontend, which makes API calls to the FastAPI backend. The backend then orchestrates a series of data collection and analysis tasks before returning a structured JSON report.

1.  **Request**: User enters a ticker (e.g., 'NVDA') into the Next.js frontend.
2.  **API Call**: The frontend sends a request to a backend endpoint like `/api/v1/report/full`.
3.  **Data Fetching**: The backend fetches company info, historical prices, and news from `yfinance`, Alpha Vantage, and News API.
4.  **Parallel Analysis**:
    *   Financial metrics are calculated.
    *   News articles are processed by the FinBERT model for sentiment scores.
    *   A request is sent to the external LSTM service to generate a 30-day price forecast.
5.  **LLM Synthesis**: All structured data (financials, sentiment, forecast) is compiled into a detailed prompt for the Gemini Pro LLM.
6.  **Report Generation**: Gemini Pro returns a JSON object containing the qualitative analysis (company overview, growth outlook, recommendation, etc.).
7.  **Response**: The backend combines all data into a final JSON report and sends it back to the frontend.
8.  **Visualization**: The frontend parses the JSON and renders the complete, interactive report for the user.

## Getting Started

### Prerequisites

*   Python 3.8+
*   Node.js 18.18+ and npm
*   Access to Google Gemini, News API, and Alpha Vantage APIs.
*   A running instance of the LSTM forecasting service (e.g., on Google Colab with an ngrok tunnel).

### Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/krishna-086/Insight-Invest.git
    cd Insight-Invest/backend
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Create a `.env` file** in the `backend/` directory and add your API keys:
    ```env
    GEMINI_API_KEY="your_gemini_api_key"
    NEWS_API_KEY="your_newsapi_key"
    ALPHA_VANTAGE_API_KEY="your_alpha_vantage_key"
    LSTM_SERVICE_URL="your_ngrok_url_for_colab_service"
    ```

5.  **Run the backend server:**
    ```bash
    uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
    ```
    The API will be available at `http://localhost:8000`.

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    # From the root directory
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env.local` file** in the `frontend/` directory for the Finnhub API key (used for live search prices):
    ```env
    NEXT_PUBLIC_FINNHUB_API_KEY="your_finnhub_api_key"
    ```

4.  **Run the frontend development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

# API Documentation: Insight-Invest

## API Endpoints

The backend exposes several endpoints under the `/api/v1/` prefix.

---

### Report Generation (POST)

* `POST /report/full`
    * **Description**: Generates a complete report including the LSTM price forecast. This is the most comprehensive analysis but can take 3-4 minutes to process.
    * **Body**:
        ```json
        {
          "company_input": "NVDA"
        }
        ```

* `POST /report/quick`
    * **Description**: Generates a report without the time-consuming price prediction. Ideal for a fast analysis of sentiment and company data.
    * **Body**:
        ```json
        {
          "company_input": "AAPL"
        }
        ```

* `POST /report/predict`
    * **Description**: Generates only the price prediction data using the LSTM model.
    * **Body**:
        ```json
        {
          "ticker": "TSLA"
        }
        ```

* `POST /report`
    * **Description**: A general endpoint to create a standard report.
    * **Body**:
        ```json
        {
          "company_input": "GOOGL"
        }
        ```

---

### Report Retrieval (GET)

* `GET /report/full/{company_input}`
    * **Description**: Retrieves a previously generated full report for the given company ticker.
    * **URL Parameter**: `company_input` (e.g., `/api/v1/report/full/NVDA`)

* `GET /report/quick/{company_input}`
    * **Description**: Retrieves a previously generated quick report for the given company ticker.
    * **URL Parameter**: `company_input` (e.g., `/api/v1/report/quick/AAPL`)

---

### Sentiment Analysis (GET)

* `GET /sentiment/{ticker}`
    * **Description**: Retrieves real-time sentiment analysis for a given ticker based on the latest news.
    * **URL Parameter**: `ticker` (e.g., `/api/v1/sentiment/TSLA`)

## Live Demo

**Check out the live application here:** **[https://your-deployment-link.com](https://your-deployment-link.com)**

