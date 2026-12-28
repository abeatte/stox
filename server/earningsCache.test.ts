import { describe, expect, it } from 'vitest';
import { extractNextEarningsDate, isSlowDataCacheValid } from './scraper.js';

describe('earnings-aware slow cache', () => {
  it('invalidates slow fields after the earnings boundary', () => {
    const now = Date.parse('2026-01-10T12:00:00Z');
    const earnings = Date.parse('2026-01-10T16:00:00Z');
    const entry = {
      data: {
        ticker: 'AAPL',
        price: 200,
        changePercent: null,
        date: '2026-01-10',
        sector: 'Technology',
        industry: 'Consumer Electronics',
        divYield: null,
        eps: null,
        totalAssets: null,
        goodwillNet: null,
        intangiblesNet: null,
        liabilitiesTotal: null,
        sharesOutstanding: null,
        dividendPercent: null,
        bookValue: null,
        priceToBook: null,
        relatedTickers: ['MSFT'],
        quoteType: 'EQUITY',
      },
      timestamp: now - 60_000,
      nextEarningsDate: earnings,
    };

    expect(isSlowDataCacheValid(entry, earnings - 1)).toBe(true);
    expect(isSlowDataCacheValid(entry, earnings)).toBe(false);
  });

  it('returns the earliest future earnings date', () => {
    const now = Date.now();
    const summary = {
      calendarEvents: {
        earnings: {
          earningsDate: [
            { raw: Math.floor(now / 1000) - 86400 },
            { raw: Math.floor((now + 7 * 86400_000) / 1000) },
            { raw: Math.floor((now + 2 * 86400_000) / 1000) },
          ],
        },
      },
    };

    const extracted = extractNextEarningsDate(summary);
    expect(extracted).not.toBeNull();
    expect(Math.abs((extracted as number) - (now + 2 * 86400_000))).toBeLessThan(1000);
  });
});
