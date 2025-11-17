import { StockMarketData } from '../types/index.js';
declare class StockDataService {
    private requestQueue;
    private retryCount;
    private maxRetries;
    /**
     * Fetch stock data with caching and batching
     */
    getStockData(symbols: string[]): Promise<StockMarketData[]>;
    /**
     * Fetch multiple stocks in parallel with request batching
     */
    private fetchStockDataParallel;
    /**
     * Fetch data for a single stock with retry logic
     */
    private fetchSingleStock;
    /**
     * Fetch CMP from Yahoo Finance API
     */
    private fetchYahooFinanceData;
    /**
     * Fetch P/E ratio and earnings from alternative source
     */
    private fetchAlternativeMetrics;
    /**
     * Fallback to Google Finance scraping
     */
    private tryGoogleFinance;
    /**
     * Clear all cached stock data
     */
    clearCache(): void;
}
export declare const stockDataService: StockDataService;
export {};
//# sourceMappingURL=stockDataService.d.ts.map